/**
 * Drives the built home page in headless Chromium: the hero drawn on the
 * ue-too canvas, panning, zooming, clicking its button, keyboard focus, the
 * theme toggle, the locales, leaving the page, phone width and no JavaScript.
 *
 * Usage: bun run test:home:page [--url <site root url>] [--only <check>,<check>]
 *
 * Without --url it serves the latest line's build (`bunx vitepress build`
 * first) with `vitepress preview` on port 4173.
 */

import type { Browser, BrowserContext, BrowserContextOptions, Page } from 'playwright'
import { launchBrowser } from './browser'
// For the window.__canvasHome test hook's type
import type {} from '../.vitepress/theme/canvas-home/canvas-home'
import { gridSpacing } from '../.vitepress/theme/canvas-home/dot-grid'

const TIMEOUT = 20000
const DEFAULT_URL = 'http://localhost:4173/'

const urlFlag = process.argv.indexOf('--url')
const urlArg = urlFlag === -1 ? DEFAULT_URL : process.argv[urlFlag + 1]
if (!urlArg) throw new Error('--url needs the site root URL')
const siteUrl = urlArg.replace(/\/?$/, '/')

interface Rect {
  x: number
  y: number
  width: number
  height: number
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}

function near(actual: number, expected: number, tolerance: number, what: string) {
  assert(Math.abs(actual - expected) <= tolerance, `${what}: expected ${expected} ± ${tolerance}, got ${actual.toFixed(2)}`)
}

async function openHome(browser: Browser, path = '', options: BrowserContextOptions = {}) {
  const context = await browser.newContext({ viewport: { width: 1400, height: 1000 }, ...options })
  const page = await context.newPage()
  await page.goto(siteUrl + path)
  await waitForCanvas(page)
  return { context, page }
}

async function waitForCanvas(page: Page) {
  await page.waitForFunction(() => window.__canvasHome, null, { timeout: TIMEOUT }).catch(() => {
    throw new Error('the home page canvas never mounted')
  })
}

// The drawing dock loads just after the canvas
async function waitForDock(page: Page) {
  await page.getByTestId('wb-dock').waitFor({ timeout: TIMEOUT })
}

async function buttonRect(page: Page): Promise<Rect> {
  const rects = await page.evaluate(() => window.__canvasHome!.buttonRects().map(r => ({ x: r.x, y: r.y, width: r.width, height: r.height })))
  assert(rects.length > 0, 'the hero has no buttons')
  return rects[0]!
}

const centre = (rect: Rect) => ({ x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 })

const camera = (page: Page) => page.evaluate(() => window.__canvasHome!.camera())

// The Back to start pill in window coordinates, or null while it's hidden
async function backRect(page: Page): Promise<Rect | null> {
  return page.evaluate(() => {
    const r = window.__canvasHome!.backButtonRect()
    return r && { x: r.x, y: r.y, width: r.width, height: r.height }
  })
}

async function drag(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(to.x, to.y, { steps: 8 })
  await page.mouse.up()
}

// Empty canvas well away from the hero, at the default 1400 × 1000 window
const EMPTY = { x: 200, y: 760 }

interface FrameSample {
  x: number
  y: number
  zoom: number
  /** Mean y of the pixels drawn inside the ink box, in canvas pixels (null without a box, or when it holds no ink) */
  inkY: number | null
}

declare global {
  interface Window {
    __frames?: FrameSample[]
  }
}

// Samples the camera after every frame the canvas draws, until stopFrames().
// With `inkBox` (world coordinates), also measures where the pixels drawn
// inside that box sit, to a fraction of a pixel
async function startFrames(page: Page, inkBox?: Rect) {
  await page.evaluate(box => {
    const home = window.__canvasHome!
    const canvas = document.querySelector<HTMLCanvasElement>('canvas.canvas-home')!
    const context = canvas.getContext('2d')!
    const frames: FrameSample[] = []
    window.__frames = frames
    // Asked for between two frames, so it runs after the canvas has drawn each one
    const tick = () => {
      if (window.__frames !== frames) return
      const camera = home.camera()
      let inkY: number | null = null
      if (box) {
        const ratio = window.devicePixelRatio
        const left = Math.round(((box.x - camera.x) * camera.zoom + window.innerWidth / 2) * ratio)
        const top = Math.round(((box.y - camera.y) * camera.zoom + window.innerHeight / 2) * ratio)
        const width = Math.round(box.width * camera.zoom * ratio)
        const height = Math.round(box.height * camera.zoom * ratio)
        const alpha = context.getImageData(left, top, width, height).data
        let ink = 0
        let weighted = 0
        for (let row = 0; row < height; row++) {
          let rowInk = 0
          for (let column = 0; column < width; column++) rowInk += alpha[(row * width + column) * 4 + 3]!
          ink += rowInk
          weighted += rowInk * (top + row + 0.5)
        }
        if (ink > 0) inkY = weighted / ink
      }
      frames.push({ ...camera, inkY })
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, inkBox ?? null)
}

async function stopFrames(page: Page): Promise<FrameSample[]> {
  return page.evaluate(() => {
    const frames = window.__frames ?? []
    delete window.__frames
    return frames
  })
}

// Pans away, flies back with the pill and returns every frame from the click to the landing
async function flyBack(page: Page, pan: { x: number; y: number }, inkBox?: Rect): Promise<FrameSample[]> {
  await drag(page, EMPTY, { x: EMPTY.x + pan.x, y: EMPTY.y + pan.y })
  await page.waitForTimeout(100)
  const rect = await backRect(page)
  assert(rect, 'Back to start did not show after panning')
  const pill = centre(rect)
  await startFrames(page, inkBox)
  await page.mouse.click(pill.x, pill.y)
  await page.waitForTimeout(1300)
  return stopFrames(page)
}

async function onPackagesPage(page: Page, locale = '') {
  const pattern = new RegExp(`^${new URL(siteUrl).pathname}${locale}packages(\\.html)?$`)
  await page.waitForURL(url => pattern.test(url.pathname), { timeout: TIMEOUT })
}

async function canvasGone(page: Page) {
  await page.waitForTimeout(300)
  assert((await page.locator('canvas.canvas-home').count()) === 0, 'the home canvas outlived the home page')
  const classes = await page.evaluate(() => document.documentElement.className)
  assert(!/\bcanvas-home\b/.test(classes), `<html> still has the canvas-home class: ${classes}`)
}

const PHONE: BrowserContextOptions = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }

// When the canvas can't run, the HTML hero shows and the page scrolls as usual; returns the page errors
async function expectFallback(context: BrowserContext): Promise<string[]> {
  const page = await context.newPage()
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto(siteUrl)
  await page
    .waitForFunction(() => document.documentElement.classList.contains('canvas-home-failed'), null, { timeout: TIMEOUT })
    .catch(() => {
      throw new Error('the page never fell back to the HTML hero')
    })
  await page.waitForTimeout(500)
  const heading = await page.locator('.VPHomeHero h1').boundingBox()
  assert(heading && heading.width > 100, `the HTML hero is hidden: ${JSON.stringify(heading)}`)
  assert(await page.locator('.VPHomeHero .actions a').first().isVisible(), 'the hero link is not visible')
  assert(await page.locator('.VPNav').isVisible(), 'the top bar is not visible')
  assert(!(await page.locator('canvas.canvas-home').isVisible()), 'the canvas still shows')
  const overflow = await page.evaluate(() => getComputedStyle(document.documentElement).overflow)
  assert(overflow !== 'hidden', 'the page is still scroll-locked')
  await context.close()
  return errors
}

const checks: Record<string, (browser: Browser) => Promise<void>> = {
  async renders(browser) {
    const { context, page } = await openHome(browser)
    const box = await page.getByTestId('canvas-home').boundingBox()
    assert(box && box.x === 0 && box.y === 0 && box.width === 1400 && box.height === 1000, `canvas box is ${JSON.stringify(box)}`)
    const heading = page.locator('.VPHomeHero h1')
    assert((await heading.textContent())?.includes('Canvas Toolkit for HTML'), 'the HTML hero heading is missing')
    const headingBox = await heading.boundingBox()
    assert(!headingBox || headingBox.width <= 1, `the HTML hero is visible: ${JSON.stringify(headingBox)}`)
    const scroll = await page.evaluate(() => {
      const root = document.documentElement
      return { x: root.scrollWidth - root.clientWidth, y: root.scrollHeight - root.clientHeight }
    })
    assert(scroll.x <= 0 && scroll.y <= 0, `the page scrolls: ${JSON.stringify(scroll)}`)
    await context.close()
  },

  async 'drag-pans'(browser) {
    const { context, page } = await openHome(browser)
    const before = await buttonRect(page)
    await drag(page, EMPTY, { x: EMPTY.x + 150, y: EMPTY.y + 80 })
    const after = await buttonRect(page)
    near(after.x - before.x, 150, 1, 'button moved across')
    near(after.y - before.y, 80, 1, 'button moved down')
    await context.close()
  },

  async 'space-drag-pans-once'(browser) {
    const { context, page } = await openHome(browser)
    const before = await buttonRect(page)
    await page.mouse.move(EMPTY.x, EMPTY.y)
    await page.keyboard.down('Space')
    await drag(page, EMPTY, { x: EMPTY.x + 100, y: EMPTY.y })
    await page.keyboard.up('Space')
    const after = await buttonRect(page)
    near(after.x - before.x, 100, 2, 'Space + drag moved the button')
    await context.close()
  },

  async 'click-navigates'(browser) {
    const { context, page } = await openHome(browser)
    const { x, y } = centre(await buttonRect(page))
    await page.mouse.click(x, y)
    await onPackagesPage(page)
    await canvasGone(page)
    await context.close()
  },

  async 'drag-from-button-stays'(browser) {
    const { context, page } = await openHome(browser)
    const url = page.url()
    const before = await buttonRect(page)
    const start = centre(before)
    await drag(page, start, { x: start.x + 100, y: start.y })
    await page.waitForTimeout(300)
    assert(page.url() === url, `dragging from the button navigated to ${page.url()}`)
    near((await buttonRect(page)).x - before.x, 100, 1, 'button moved with the drag')
    await context.close()
  },

  async 'hover-cursor'(browser) {
    const { context, page } = await openHome(browser)
    const cursor = () => page.getByTestId('canvas-home').evaluate(el => el.style.cursor)
    const { x, y } = centre(await buttonRect(page))
    await page.mouse.move(x, y)
    assert((await cursor()) === 'pointer', `cursor over the button is ${await cursor()}`)
    await page.mouse.move(EMPTY.x, EMPTY.y)
    assert((await cursor()) === 'grab', `cursor over empty canvas is ${await cursor()}`)
    await context.close()
  },

  async 'ctrl-click-new-tab'(browser) {
    const { context, page } = await openHome(browser)
    const url = page.url()
    const { x, y } = centre(await buttonRect(page))
    // mouse.click() has no modifiers option: hold Ctrl on the keyboard instead
    await page.keyboard.down('Control')
    const [popup] = await Promise.all([context.waitForEvent('page', { timeout: TIMEOUT }), page.mouse.click(x, y)])
    await page.keyboard.up('Control')
    await popup.waitForLoadState()
    assert(/\/packages(\.html)?$/.test(new URL(popup.url()).pathname), `new tab opened ${popup.url()}`)
    assert(page.url() === url, `the home tab navigated to ${page.url()}`)
    await context.close()
  },

  async 'middle-click-new-tab'(browser) {
    const { context, page } = await openHome(browser)
    const url = page.url()
    const { x, y } = centre(await buttonRect(page))
    const [popup] = await Promise.all([
      context.waitForEvent('page', { timeout: TIMEOUT }),
      page.mouse.click(x, y, { button: 'middle' }),
    ])
    await popup.waitForLoadState()
    assert(/\/packages(\.html)?$/.test(new URL(popup.url()).pathname), `new tab opened ${popup.url()}`)
    assert(page.url() === url, `the home tab navigated to ${page.url()}`)
    await context.close()
  },

  async keyboard(browser) {
    const { context, page } = await openHome(browser)
    // Pan the button out of view, as far as the bounds allow
    await drag(page, { x: 100, y: 500 }, { x: 1350, y: 500 })
    const away = await buttonRect(page)
    assert(away.x > 1400, `the button is still in view at x ${away.x}`)
    let focused = false
    for (let i = 0; i < 30 && !focused; i++) {
      await page.keyboard.press('Tab')
      focused = await page.evaluate(() => !!document.activeElement?.closest('.VPHomeHero .actions'))
    }
    assert(focused, 'Tab never reached the hero link')
    const back = await buttonRect(page)
    assert(back.x >= 0 && back.x + back.width <= 1400 && back.y >= 0 && back.y + back.height <= 1000, `focused button is out of view: ${JSON.stringify(back)}`)
    await page.keyboard.press('Enter')
    await onPackagesPage(page)
    await context.close()
  },

  async 'back-to-start'(browser) {
    const { context, page } = await openHome(browser)
    const start = await camera(page)
    assert((await backRect(page)) === null, 'Back to start shows before the camera moved')
    await drag(page, EMPTY, { x: EMPTY.x + 300, y: EMPTY.y + 150 })
    await page.mouse.move(700, 400)
    await page.keyboard.down('Control')
    await page.mouse.wheel(0, -200)
    await page.keyboard.up('Control')
    await page.waitForTimeout(100)
    const rect = await backRect(page)
    assert(rect, 'Back to start did not show after panning and zooming')
    const cursor = () => page.getByTestId('canvas-home').evaluate(el => el.style.cursor)
    const { x, y } = centre(rect)
    await page.mouse.move(x, y)
    assert((await cursor()) === 'pointer', `cursor over Back to start is ${await cursor()}`)
    await page.mouse.click(x, y)
    await page.waitForTimeout(200)
    // The pill hides during the flight, so the cursor over the now empty canvas is a hand again
    assert((await cursor()) === 'grab', `cursor during the flight is ${await cursor()}`)
    await page.waitForTimeout(1300)
    const end = await camera(page)
    assert(end.x === start.x && end.y === start.y && end.zoom === start.zoom, `landed at ${JSON.stringify(end)}, start was ${JSON.stringify(start)}`)
    assert((await backRect(page)) === null, 'Back to start still shows at the start view')
    await context.close()
  },

  // A trip back that only pans slides straight home: the zoom never changes on the way
  async 'back-to-start-keeps-zoom'(browser) {
    const { context, page } = await openHome(browser)
    const start = await camera(page)
    const frames = await flyBack(page, { x: 300, y: 150 })
    const first = frames[0]!
    const last = frames[frames.length - 1]!
    assert(first.x !== start.x && first.y !== start.y, `the recording missed the flight: it starts at ${JSON.stringify(first)}`)
    assert(last.x === start.x && last.y === start.y, `landed at ${JSON.stringify(last)}, start was ${JSON.stringify(start)}`)
    const moving = frames.filter((frame, i) => i > 0 && (frame.x !== frames[i - 1]!.x || frame.y !== frames[i - 1]!.y))
    assert(moving.length >= 20, `only ${moving.length} frames of flight`)
    const lowest = Math.min(...frames.map(frame => frame.zoom))
    const highest = Math.max(...frames.map(frame => frame.zoom))
    near(lowest, start.zoom, 1e-9, 'lowest zoom on a pan-only trip back')
    near(highest, start.zoom, 1e-9, 'highest zoom on a pan-only trip back')
    await context.close()
  },

  // The hero's text glides with the camera: Chromium would snap each line to
  // whole pixels vertically, so the text hopped while everything else slid
  async 'hero-text-glides'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const start = await camera(page)
    const button = await buttonRect(page)
    // The heading and tagline: the 270 world units above the button's top margin
    const inkBox = {
      x: (button.x + button.width / 2 - 700) / start.zoom + start.x - 340,
      y: (button.y - 500) / start.zoom + start.y - 290,
      width: 680,
      height: 270,
    }
    const frames = await flyBack(page, { x: 160, y: 110 }, inkBox)
    const ratio = await page.evaluate(() => window.devicePixelRatio)
    // Where the ink sits in the world; with the camera followed exactly, the same place in every frame
    const inWorld = (frame: FrameSample) => (frame.inkY! / ratio - 500) / frame.zoom + frame.y
    assert(frames.every(frame => frame.inkY !== null), 'a frame had no hero text in view')
    const last = frames[frames.length - 1]!
    assert(last.x === start.x && last.y === start.y, `landed at ${JSON.stringify(last)}, start was ${JSON.stringify(start)}`)
    const moving = frames.filter((frame, i) => i > 0 && frame.y !== frames[i - 1]!.y)
    assert(moving.length >= 20, `only ${moving.length} frames of flight`)
    // How far off, in canvas pixels, the text is drawn from where the camera puts it
    const offTrack = frames.map(frame => (inWorld(frame) - inWorld(last)) * frame.zoom * ratio)
    const worst = Math.max(...offTrack.map(Math.abs))
    assert(worst <= 0.25, `the hero text strays ${worst.toFixed(2)}px from the camera's path (snapping to whole pixels gives about 0.5)`)
    await context.close()
  },

  // The dot grid is a dashed line per row, each dash a dot. As one path with a
  // square per dot, its fill reached across the whole window, and browsers
  // spend time on every pixel a path's fill spans: on each frame the grid cost
  // more than the rest of the canvas put together
  async 'grid-draws-in-rows'(browser) {
    const { context, page } = await openHome(browser)
    const frame = await page.evaluate(
      () =>
        new Promise<{ squares: number; rows: number }>(resolve => {
          const prototype = CanvasRenderingContext2D.prototype
          const { beginPath, rect, fill, stroke } = prototype
          // Squares in the path being built, the most a single fill() held, and the dashed lines stroked
          let building = 0
          let squares = 0
          let rows = 0
          prototype.beginPath = function () {
            building = 0
            beginPath.call(this)
          }
          prototype.rect = function (x: number, y: number, w: number, h: number) {
            building++
            rect.call(this, x, y, w, h)
          }
          prototype.fill = function (...args: unknown[]) {
            squares = Math.max(squares, building)
            fill.apply(this, args as [])
          }
          prototype.stroke = function (...args: unknown[]) {
            if (this.getLineDash().length > 0) rows++
            stroke.apply(this, args as [])
          }
          // The canvas draws before these callbacks run: count one whole frame of its drawing
          requestAnimationFrame(() => {
            squares = 0
            rows = 0
            requestAnimationFrame(() => {
              Object.assign(prototype, { beginPath, rect, fill, stroke })
              resolve({ squares, rows })
            })
          })
        }),
    )
    assert(frame.squares === 0, `one fill() covered ${frame.squares} dots: the grid is a single path again`)
    // 1000px of window with a row every 40px
    assert(frame.rows >= 20 && frame.rows <= 30, `the grid stroked ${frame.rows} dashed rows, expected about 25`)

    // The dashes land on the grid: a dot on a grid point, nothing halfway to the next, before and after a pan
    const dots = async () => {
      const view = await camera(page)
      const spacing = gridSpacing(view.zoom)
      // The grid point nearest to EMPTY, and where it is in the window
      const nearest = (window: number, centre: number, at: number) => Math.round(((window - centre) / view.zoom + at) / spacing) * spacing
      const world = { x: nearest(EMPTY.x, 700, view.x), y: nearest(EMPTY.y, 500, view.y) }
      const on = { x: (world.x - view.x) * view.zoom + 700, y: (world.y - view.y) * view.zoom + 500 }
      const half = (spacing * view.zoom) / 2
      return page.getByTestId('canvas-home').evaluate((canvas: HTMLCanvasElement, points) => {
        const ratio = window.devicePixelRatio
        const context = canvas.getContext('2d')!
        return points.map(point => context.getImageData(Math.floor(point.x * ratio), Math.floor(point.y * ratio), 1, 1).data[3]!)
      }, [on, { x: on.x + half, y: on.y }, { x: on.x, y: on.y + half }, { x: on.x + half, y: on.y + half }])
    }
    for (const pan of [null, { x: 53, y: 31 }]) {
      if (pan) await drag(page, EMPTY, { x: EMPTY.x + pan.x, y: EMPTY.y + pan.y })
      await page.waitForTimeout(100)
      const [dot, right, below, diagonal] = await dots()
      assert(dot! > 20, `no dot on a grid point${pan ? ' after panning' : ''}: alpha ${dot}`)
      assert(right === 0 && below === 0 && diagonal === 0, `ink between the dots${pan ? ' after panning' : ''}: alpha ${right}, ${below}, ${diagonal}`)
    }
    await context.close()
  },

  async 'back-to-start-keyboard'(browser) {
    const { context, page } = await openHome(browser)
    const start = await camera(page)
    await drag(page, EMPTY, { x: EMPTY.x + 300, y: EMPTY.y + 150 })
    let focused = false
    for (let i = 0; i < 30 && !focused; i++) {
      await page.keyboard.press('Tab')
      focused = await page.evaluate(() => document.activeElement?.getAttribute('data-testid') === 'canvas-home-back')
    }
    assert(focused, 'Tab never reached Back to start')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(1500)
    const end = await camera(page)
    assert(end.x === start.x && end.y === start.y && end.zoom === start.zoom, `landed at ${JSON.stringify(end)}, start was ${JSON.stringify(start)}`)
    await context.close()
  },

  async 'back-to-start-interrupted'(browser) {
    const { context, page } = await openHome(browser)
    const start = await camera(page)
    await drag(page, EMPTY, { x: EMPTY.x + 400, y: EMPTY.y + 200 })
    const rect = await backRect(page)
    assert(rect, 'Back to start did not show after panning')
    const { x, y } = centre(rect)
    await page.mouse.click(x, y)
    await page.waitForTimeout(300)
    await drag(page, EMPTY, { x: EMPTY.x - 100, y: EMPTY.y })
    const afterDrag = await camera(page)
    await page.waitForTimeout(1300)
    const end = await camera(page)
    assert(end.x === afterDrag.x && end.y === afterDrag.y && end.zoom === afterDrag.zoom, `the flight kept going after the drag: ${JSON.stringify(afterDrag)} → ${JSON.stringify(end)}`)
    assert(end.x !== start.x || end.y !== start.y, 'the camera still reached the start view')
    await context.close()
  },

  async 'back-to-start-two-fingers'(browser) {
    const { context, page } = await openHome(browser, '', PHONE)
    const cdp = await context.newCDPSession(page)
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: { x: number; y: number; id: number }[]) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points })
    const swipe = async (dx: number) => {
      await touch('touchStart', [{ x: 100, y: 400, id: 0 }])
      for (let i = 1; i <= 6; i++) await touch('touchMove', [{ x: 100 + (i * dx) / 6, y: 400, id: 0 }])
      await touch('touchEnd', [])
      await page.waitForTimeout(100)
    }
    await swipe(120)
    const rect = await backRect(page)
    assert(rect, 'Back to start did not show after panning')
    const pill = centre(rect)
    // A finger on the canvas, then a second on the pill. touchEnd lifts them in
    // the order they went down, so the canvas finger lifts while the pill is pressed
    await touch('touchStart', [{ x: 100, y: 300, id: 0 }])
    await touch('touchStart', [{ x: 100, y: 300, id: 0 }, { x: pill.x, y: pill.y, id: 1 }])
    await touch('touchEnd', [])
    await page.waitForTimeout(1300)
    const before = await camera(page)
    await swipe(60)
    const after = await camera(page)
    assert(after.x !== before.x, `one finger no longer pans after a two-finger press on Back to start: ${JSON.stringify(before)} → ${JSON.stringify(after)}`)
    await context.close()
  },

  async zoom(browser) {
    const { context, page } = await openHome(browser)
    const zoom = () => page.evaluate(() => window.__canvasHome!.camera().zoom)
    await page.mouse.move(700, 500)
    await page.keyboard.down('Control')
    await page.mouse.wheel(0, -200)
    await page.waitForTimeout(100)
    const zoomedIn = await zoom()
    assert(zoomedIn > 1, `Ctrl + scroll up left zoom at ${zoomedIn}`)
    for (let i = 0; i < 40; i++) await page.mouse.wheel(0, -400)
    await page.waitForTimeout(100)
    assert((await zoom()) <= 4 + 1e-6, `zoomed in past 4: ${await zoom()}`)
    for (let i = 0; i < 80; i++) await page.mouse.wheel(0, 400)
    await page.waitForTimeout(100)
    const out = await zoom()
    assert(out >= 0.25 - 1e-6, `zoomed out past 0.25: ${out}`)
    assert(out <= 0.25 + 1e-3, `zooming out stopped at ${out}, before 0.25`)
    await page.keyboard.up('Control')
    await context.close()
  },

  // Boards start in keyboard-mouse mode: a plain scroll zooms at the cursor
  async 'scroll-zooms'(browser) {
    const { context, page } = await openHome(browser)
    const before = (await camera(page)).zoom
    await page.mouse.move(700, 500)
    await page.mouse.wheel(0, -200)
    await page.waitForTimeout(100)
    const after = (await camera(page)).zoom
    assert(after > before, `a plain scroll left the zoom at ${after} (was ${before})`)
    await context.close()
  },

  // A remembered trackpad choice: the board opens in trackpad mode, where a plain scroll pans
  async 'input-mode-stored'(browser) {
    const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } })
    await context.addInitScript(() => localStorage.setItem('ue-too:home-input-mode', 'trackpad'))
    const page = await context.newPage()
    await page.goto(siteUrl)
    await waitForCanvas(page)
    const mode = await page.evaluate(() => window.__canvasHome!.inputMode())
    assert(mode === 'trackpad', `the board opened in ${mode} mode`)
    const before = await camera(page)
    await page.mouse.move(700, 500)
    await page.mouse.wheel(0, 200)
    await page.waitForTimeout(100)
    const after = await camera(page)
    near(after.zoom, before.zoom, 1e-6, 'zoom after a plain scroll in trackpad mode')
    assert(after.x !== before.x || after.y !== before.y, `a plain scroll in trackpad mode left the camera at ${JSON.stringify(after)}`)
    await context.close()
  },

  // There's room to draw: the camera can travel 4,000 world units from the hero
  async 'pan-room'(browser) {
    const { context, page } = await openHome(browser)
    for (let i = 0; i < 8; i++) await drag(page, EMPTY, { x: EMPTY.x + 600, y: EMPTY.y })
    const { x } = await camera(page)
    assert(x < -1000, `panning stopped at x = ${x}`)
    assert(x >= -4000 - 1e-6, `panned past the limit: x = ${x}`)
    await context.close()
  },

  async theme(browser) {
    const { context, page } = await openHome(browser)
    const pixel = async () => {
      const { x, y } = await buttonRect(page)
      // A point inside the button, clear of its label
      return page.getByTestId('canvas-home').evaluate((canvas: HTMLCanvasElement, at) => {
        const ratio = window.devicePixelRatio
        return [...canvas.getContext('2d')!.getImageData(Math.round(at.x * ratio), Math.round(at.y * ratio), 1, 1).data].join(',')
      }, { x: x + 8, y: y + 20 })
    }
    const before = await pixel()
    await page.locator('.VPNavBarAppearance .VPSwitchAppearance').click()
    await page.waitForTimeout(300)
    const after = await pixel()
    assert(before !== after, `the button stayed ${before} after switching the theme`)
    await context.close()
  },

  async locales(browser) {
    for (const locale of ['ja/', 'zh-TW/']) {
      const { context, page } = await openHome(browser, locale)
      const { x, y } = centre(await buttonRect(page))
      await page.mouse.click(x, y)
      await onPackagesPage(page, locale)
      await context.close()
    }
  },

  async 'back-and-forth'(browser) {
    const { context, page } = await openHome(browser)
    const { x, y } = centre(await buttonRect(page))
    await page.mouse.click(x, y)
    await onPackagesPage(page)
    await page.goBack()
    await waitForCanvas(page)
    assert((await page.locator('canvas.canvas-home').count()) === 1, 'expected exactly one canvas after coming back')
    const classes = await page.evaluate(() => document.documentElement.className)
    assert(/\bcanvas-home\b/.test(classes), `<html> lost the canvas-home class: ${classes}`)
    await context.close()
  },

  async 'other-pages'(browser) {
    const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } })
    const page = await context.newPage()
    await page.goto(`${siteUrl}board/`)
    await page.waitForLoadState('networkidle')
    await canvasGone(page)
    await page.evaluate(() => window.scrollTo(0, 400))
    assert((await page.evaluate(() => window.scrollY)) > 0, 'the board overview page no longer scrolls')
    await context.close()
  },

  async phone(browser) {
    const { context, page } = await openHome(browser, '', PHONE)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    assert(overflow === 0, `the page scrolls sideways by ${overflow}px`)
    const before = await buttonRect(page)
    assert(before.x >= 0 && before.x + before.width <= 390, `button is outside the screen: ${JSON.stringify(before)}`)

    // One finger drags the canvas
    const cdp = await context.newCDPSession(page)
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x: number, y: number) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    await touch('touchStart', 100, 720)
    for (let i = 1; i <= 6; i++) await touch('touchMove', 100 + i * 10, 720 + i * 10)
    await touch('touchEnd', 160, 780)
    const after = await buttonRect(page)
    near(after.x - before.x, 60, 2, 'one-finger drag moved the button across')
    near(after.y - before.y, 60, 2, 'one-finger drag moved the button down')

    const { x, y } = centre(after)
    await page.touchscreen.tap(x, y)
    await onPackagesPage(page)
    await context.close()
  },

  async 'second-finger'(browser) {
    const { context, page } = await openHome(browser, '', PHONE)
    const camera = () => page.evaluate(() => window.__canvasHome!.camera())
    const cdp = await context.newCDPSession(page)
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: { x: number; y: number; id: number }[]) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points })
    // One finger pans 200px, then a second finger lands and both barely move
    await touch('touchStart', [{ x: 100, y: 600, id: 0 }])
    for (let i = 1; i <= 10; i++) await touch('touchMove', [{ x: 100 + i * 20, y: 600, id: 0 }])
    const before = await camera()
    await touch('touchStart', [{ x: 300, y: 600, id: 0 }, { x: 300, y: 700, id: 1 }])
    for (let i = 1; i <= 2; i++) await touch('touchMove', [{ x: 300, y: 600 + i, id: 0 }, { x: 300, y: 700 + i, id: 1 }])
    await touch('touchEnd', [])
    await page.waitForTimeout(100)
    const after = await camera()
    near(after.zoom, before.zoom, 0.05, 'zoom after the second finger landed')
    assert(Math.hypot(after.x - before.x, after.y - before.y) < 10, `the camera jumped from ${JSON.stringify(before)} to ${JSON.stringify(after)}`)
    await context.close()
  },

  // With a drawing tool, drawing over the hero's button draws instead of following the link
  async 'draw-over-hero'(browser) {
    const { context, page } = await openHome(browser)
    await page.evaluate(() => window.__canvasHome!.editor.setTool('pen'))
    const rect = await buttonRect(page)
    await drag(page, { x: rect.x - 40, y: rect.y + rect.height / 2 }, { x: rect.x + rect.width + 40, y: rect.y + rect.height / 2 })
    await page.waitForTimeout(500)
    assert(new URL(page.url()).pathname === new URL(siteUrl).pathname, `drawing over the button navigated to ${page.url()}`)
    const size = await page.evaluate(() => window.__canvasHome!.editor.document.size)
    assert(size === 1, `the stroke left ${size} shapes`)
    await context.close()
  },

  // A shape lying over the button wins the click; the uncovered part still works
  async 'shape-over-button'(browser) {
    const { context, page } = await openHome(browser)
    const rect = await buttonRect(page)
    await page.evaluate(r => {
      const editor = window.__canvasHome!.editor
      const topLeft = editor.toWorld({ x: r.x - 10, y: r.y - 10 })
      const bottomRight = editor.toWorld({ x: r.x + r.width / 2, y: r.y + r.height + 10 })
      editor.document.put({
        id: 'cover',
        type: 'rect',
        x: topLeft.x,
        y: topLeft.y,
        w: bottomRight.x - topLeft.x,
        h: bottomRight.y - topLeft.y,
        rotation: 0,
        index: 'V',
        seed: 1,
        style: { color: 'ink', size: 'm', fill: 'solid' },
      })
    }, rect)
    await page.mouse.click(rect.x + rect.width / 4, rect.y + rect.height / 2)
    await page.waitForTimeout(500)
    assert(new URL(page.url()).pathname === new URL(siteUrl).pathname, 'a click on the shape followed the link underneath')
    await page.mouse.click(rect.x + (rect.width * 3) / 4, rect.y + rect.height / 2)
    await onPackagesPage(page)
    await context.close()
  },

  // Back to start takes its press whatever the tool
  async 'pill-beats-pen'(browser) {
    const { context, page } = await openHome(browser)
    const start = await camera(page)
    await drag(page, EMPTY, { x: EMPTY.x + 400, y: EMPTY.y + 200 })
    await page.evaluate(() => window.__canvasHome!.editor.setTool('pen'))
    const rect = await backRect(page)
    assert(rect, 'Back to start did not show after panning')
    const { x, y } = centre(rect)
    await page.mouse.click(x, y)
    await page.waitForTimeout(1300)
    const end = await camera(page)
    near(end.x, start.x, 1, 'camera x after Back to start')
    near(end.y, start.y, 1, 'camera y after Back to start')
    const size = await page.evaluate(() => window.__canvasHome!.editor.document.size)
    assert(size === 0, `clicking Back to start with the pen drew ${size} shapes`)
    await context.close()
  },

  // A drawing is kept in the browser across reloads, and clearing it is kept too
  async 'drawing-persists'(browser) {
    const { context, page } = await openHome(browser)
    const size = () => page.evaluate(() => window.__canvasHome!.editor.document.size)
    await page.evaluate(() => window.__canvasHome!.editor.setTool('pen'))
    await drag(page, EMPTY, { x: EMPTY.x + 120, y: EMPTY.y - 40 })
    await page.waitForTimeout(600)
    await page.reload()
    await waitForCanvas(page)
    assert((await size()) === 1, `after a reload the board has ${await size()} shapes`)
    await page.evaluate(() => window.__canvasHome!.editor.clear())
    await page.waitForTimeout(600)
    await page.reload()
    await waitForCanvas(page)
    assert((await size()) === 0, `after clearing and reloading the board has ${await size()} shapes`)
    await context.close()
  },

  // The dock picks tools; a drawing tool swaps the hint for the style panel
  async 'dock-tools'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const dock = page.getByTestId('wb-dock')
    const tool = () => page.evaluate(() => window.__canvasHome!.editor.tool)
    assert(await page.getByTestId('wb-hint').isVisible(), 'the hint is hidden with the hand tool')
    assert(!(await page.getByTestId('wb-style').isVisible()), 'the style panel shows with the hand tool')
    await dock.getByRole('button', { name: 'Pen', exact: true }).click()
    assert((await tool()) === 'pen', `the Pen button picked ${await tool()}`)
    assert((await dock.getByRole('button', { name: 'Pen', exact: true }).getAttribute('aria-pressed')) === 'true', 'Pen is not pressed')
    await page.keyboard.press('r')
    assert((await dock.getByRole('button', { name: 'Rectangle', exact: true }).getAttribute('aria-pressed')) === 'true', 'R did not press Rectangle')
    await drag(page, EMPTY, { x: EMPTY.x + 120, y: EMPTY.y - 80 })
    const size = await page.evaluate(() => window.__canvasHome!.editor.document.size)
    assert(size === 1, `drawing a rectangle left ${size} shapes`)
    await dock.getByRole('button', { name: 'Pen', exact: true }).click()
    assert(await page.getByTestId('wb-style').isVisible(), 'the style panel is hidden with a drawing tool')
    assert(!(await page.getByTestId('wb-hint').isVisible()), 'the hint shows with a drawing tool')
    await context.close()
  },

  async 'dock-undo-clear'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const dock = page.getByTestId('wb-dock')
    const size = () => page.evaluate(() => window.__canvasHome!.editor.document.size)
    await dock.getByRole('button', { name: 'Pen', exact: true }).click()
    await drag(page, EMPTY, { x: EMPTY.x + 120, y: EMPTY.y - 40 })
    assert((await size()) === 1, 'the stroke was not drawn')
    await dock.getByRole('button', { name: 'Undo' }).click()
    assert((await size()) === 0, 'Undo kept the stroke')
    await dock.getByRole('button', { name: 'Redo' }).click()
    assert((await size()) === 1, 'Redo did not bring it back')
    const clear = dock.getByRole('button', { name: 'Clear the board' })
    await clear.click()
    assert((await size()) === 0, 'Clear kept the stroke')
    assert(await clear.isDisabled(), 'Clear is enabled on an empty board')
    await page.keyboard.press('Control+z')
    assert((await size()) === 1, 'Ctrl+Z did not undo the clear')
    await context.close()
  },

  async 'dock-style'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const dock = page.getByTestId('wb-dock')
    const panel = page.getByTestId('wb-style')
    await dock.getByRole('button', { name: 'Rectangle', exact: true }).click()
    assert(await panel.getByRole('button', { name: 'Hatched' }).isVisible(), 'the fill options are hidden for rectangles')
    await panel.getByRole('button', { name: 'Red' }).click()
    await drag(page, EMPTY, { x: EMPTY.x + 120, y: EMPTY.y - 80 })
    const style = () => page.evaluate(() => window.__canvasHome!.editor.document.all()[0]!.style)
    assert((await style()).color === 'red', `the rectangle is ${(await style()).color}`)
    // The rectangle is selected after drawing; the panel restyles it
    await panel.getByRole('button', { name: 'Large' }).click()
    assert((await style()).size === 'l', `the rectangle's size is ${(await style()).size}`)
    await dock.getByRole('button', { name: 'Pen', exact: true }).click()
    assert(!(await panel.getByRole('button', { name: 'Hatched' }).isVisible()), 'the fill options show for the pen')
    await context.close()
  },

  async 'dock-delete'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const dock = page.getByTestId('wb-dock')
    const panel = page.getByTestId('wb-style')
    const size = () => page.evaluate(() => window.__canvasHome!.editor.document.size)
    await dock.getByRole('button', { name: 'Rectangle', exact: true }).click()
    assert(!(await page.getByTestId('wb-delete').isVisible()), 'Delete shows with nothing selected')
    await drag(page, EMPTY, { x: EMPTY.x + 120, y: EMPTY.y - 80 })
    // The rectangle is selected after drawing
    const del = panel.getByTestId('wb-delete')
    assert(await del.isVisible(), 'Delete is hidden with a shape selected')
    assert((await size()) === 1, 'the rectangle was not drawn')
    await del.click()
    assert((await size()) === 0, 'Delete kept the rectangle')
    assert(!(await del.isVisible()), 'Delete stays visible with nothing selected')
    await context.close()
  },

  async 'dock-eraser'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const dock = page.getByTestId('wb-dock')
    const panel = page.getByTestId('wb-style')
    const pens = () =>
      page.evaluate(() => window.__canvasHome!.editor.document.all().filter(shape => shape.type === 'pen').length)
    await dock.getByRole('button', { name: 'Pen', exact: true }).click()
    await drag(page, { x: EMPTY.x, y: EMPTY.y - 40 }, { x: EMPTY.x + 200, y: EMPTY.y - 40 })
    assert((await pens()) === 1, 'the pen stroke was not drawn')
    await dock.getByRole('button', { name: 'Eraser', exact: true }).click()
    assert(await panel.isVisible(), 'the panel is hidden with the eraser picked')
    assert((await panel.getAttribute('aria-label')) === 'Eraser size', 'the panel is not labelled Eraser size')
    const slider = panel.getByRole('slider', { name: 'Eraser size' })
    assert((await slider.inputValue()) === '16', `the eraser slider starts at ${await slider.inputValue()}`)
    await slider.fill('32')
    const width = await page.evaluate(() => window.__canvasHome!.editor.getState().eraserWidth)
    assert(width === 32, `the eraser slider set the width to ${width}`)
    // Erasing across the middle of the stroke leaves two pieces
    await drag(page, { x: EMPTY.x + 100, y: EMPTY.y - 100 }, { x: EMPTY.x + 100, y: EMPTY.y + 20 })
    assert((await pens()) === 2, `erasing across the stroke left ${await pens()} pen strokes`)
    await context.close()
  },

  // The pen's width is a slider, for the next stroke and for selected strokes
  async 'dock-stroke-width'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const dock = page.getByTestId('wb-dock')
    const panel = page.getByTestId('wb-style')
    const slider = panel.getByRole('slider', { name: 'Stroke width' })
    const widths = () =>
      page.evaluate(() => window.__canvasHome!.editor.document.all().map(shape => shape.style.width))
    await dock.getByRole('button', { name: 'Pen', exact: true }).click()
    assert(await slider.isVisible(), 'the stroke width slider is hidden with the pen')
    assert(!(await panel.getByRole('button', { name: 'Large' }).isVisible()), 'the sizes show for the pen')
    assert((await slider.inputValue()) === '2.5', `the slider starts at ${await slider.inputValue()}`)
    await slider.fill('8')
    await drag(page, EMPTY, { x: EMPTY.x + 200, y: EMPTY.y - 40 })
    assert(JSON.stringify(await widths()) === '[8]', `the stroke's width is ${JSON.stringify(await widths())}`)
    // Selected strokes show their width; one drag along the slider is one undo step
    await page.keyboard.press('v')
    await page.keyboard.press('Control+a')
    assert(await slider.isVisible(), 'the stroke width slider is hidden for a selected stroke')
    assert((await slider.inputValue()) === '8', `the selected stroke shows ${await slider.inputValue()}`)
    const box = await slider.boundingBox()
    assert(box, 'the slider has no box')
    await page.mouse.move(box.x + box.width * 0.6, box.y + box.height / 2)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width * 0.9, box.y + box.height / 2, { steps: 6 })
    await page.mouse.up()
    const dragged = (await widths())[0]!
    assert(dragged > 8, `dragging the slider left the width at ${dragged}`)
    // The slider let go of focus: tool letters work at once
    await page.keyboard.press('r')
    assert((await page.evaluate(() => window.__canvasHome!.editor.tool)) === 'rect', 'R did not pick Rectangle after the slider')
    assert(await panel.getByRole('button', { name: 'Large' }).isVisible(), 'the sizes are hidden for rectangles')
    await page.keyboard.press('Control+z')
    assert(JSON.stringify(await widths()) === '[8]', `one undo left the width at ${JSON.stringify(await widths())}`)
    await context.close()
  },

  async 'dock-keyboard'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const dock = page.getByTestId('wb-dock')
    await dock.getByRole('button', { name: 'Hand', exact: true }).focus()
    await page.keyboard.press('ArrowRight')
    const focused = await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))
    assert(focused === 'Select', `ArrowRight moved focus to ${focused}`)
    await page.keyboard.press('Enter')
    assert((await page.evaluate(() => window.__canvasHome!.editor.tool)) === 'select', 'Enter did not pick Select')
    assert((await dock.getByRole('button', { name: 'Hand', exact: true }).getAttribute('tabindex')) === '-1', 'more than one dock button is in the tab order')
    // Typing in the site search doesn't switch tools
    await page.locator('.VPNavBarSearch button').first().click()
    await page.waitForFunction(() => document.activeElement?.classList.contains('search-input'), null, { timeout: TIMEOUT })
    await page.keyboard.type('rope')
    await page.waitForTimeout(200)
    assert((await page.evaluate(() => window.__canvasHome!.editor.tool)) === 'select', 'typing in search switched tools')
    await context.close()
  },

  async 'dock-phone'(browser) {
    const { context, page } = await openHome(browser, '', PHONE)
    await waitForDock(page)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    assert(overflow === 0, `the page scrolls sideways by ${overflow}px`)
    const dock = page.getByTestId('wb-dock')
    const box = await dock.boundingBox()
    assert(box && box.x >= 0 && box.x + box.width <= 390, `the dock is ${JSON.stringify(box)}`)
    await dock.getByRole('button', { name: 'Shapes' }).tap()
    const menu = page.getByTestId('wb-shapes-menu')
    assert(await menu.isVisible(), 'the Shapes menu did not open')
    await menu.getByRole('button', { name: 'Ellipse' }).tap()
    assert(!(await menu.isVisible()), 'the Shapes menu stayed open')
    assert((await page.evaluate(() => window.__canvasHome!.editor.tool)) === 'ellipse', 'Ellipse was not picked')
    const cdp = await context.newCDPSession(page)
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x: number, y: number) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    await touch('touchStart', 80, 200)
    for (let i = 1; i <= 6; i++) await touch('touchMove', 80 + i * 15, 200 + i * 10)
    await touch('touchEnd', 170, 260)
    const shapes = await page.evaluate(() => window.__canvasHome!.editor.document.all().map(s => s.type))
    assert(shapes.length === 1 && shapes[0] === 'ellipse', `a one-finger drag drew ${JSON.stringify(shapes)}`)
    await dock.getByRole('button', { name: 'More' }).tap()
    assert(await page.getByTestId('wb-more-menu').getByRole('button', { name: 'Clear the board' }).isVisible(), 'More has no Clear')
    await context.close()
  },

  // Common phone widths narrower than 390px fit the dock and the style panel, with room to spare
  async 'dock-narrow-phone'(browser) {
    for (const width of [360, 320]) {
      const { context, page } = await openHome(browser, '', { ...PHONE, viewport: { width, height: 740 } })
      await waitForDock(page)
      const fits = async (testId: string) => {
        const box = await page.getByTestId(testId).boundingBox()
        assert(box && box.x >= 7.5 && box.x + box.width <= width - 7.5, `at ${width}px ${testId} is ${JSON.stringify(box)}`)
      }
      await fits('wb-dock')
      await page.getByTestId('wb-dock').getByRole('button', { name: 'Shapes' }).tap()
      await page.getByTestId('wb-shapes-menu').getByRole('button', { name: 'Rectangle' }).tap()
      assert(await page.getByTestId('wb-style').getByRole('button', { name: 'Solid' }).isVisible(), 'the fill options are hidden for rectangles')
      await fits('wb-style')
      await page.getByTestId('wb-dock').getByRole('button', { name: 'Pen', exact: true }).tap()
      assert(await page.getByTestId('wb-stroke-width').isVisible(), 'the stroke width slider is hidden on a phone')
      await fits('wb-style')
      await context.close()
    }
  },

  // On short windows the page still opens with the hero's buttons above the dock
  async 'hero-above-dock'(browser) {
    const windows: BrowserContextOptions[] = [
      { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true },
      { viewport: { width: 1024, height: 520 } },
      { viewport: { width: 1280, height: 600 } },
    ]
    for (const options of windows) {
      const { context, page } = await openHome(browser, '', options)
      await waitForDock(page)
      await page.waitForTimeout(300)
      const stack = await page.getByTestId('wb-stack').boundingBox()
      const rects = await page.evaluate(() => window.__canvasHome!.buttonRects().map(r => ({ top: r.top, bottom: r.bottom })))
      assert(stack, 'the dock is missing')
      for (const r of rects) {
        assert(r.bottom <= stack.y, `at ${options.viewport!.width}×${options.viewport!.height} a hero button (${r.top}–${r.bottom}) is under the dock (top ${stack.y})`)
      }
      assert((await backRect(page)) === null, `at ${options.viewport!.width}×${options.viewport!.height} Back to start shows on a page that has not moved`)
      await context.close()
    }
  },

  // Tabbing to a hero link whose button lies under the dock brings the button out
  async 'hero-focus-above-dock'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const stack = await page.getByTestId('wb-stack').boundingBox()
    assert(stack, 'the dock is missing')
    const before = await buttonRect(page)
    const dy = stack.y + 20 - before.y
    await drag(page, { x: 200, y: 200 }, { x: 200, y: 200 + dy })
    const under = await buttonRect(page)
    assert(under.y + under.height > stack.y, `the button did not move under the dock: ${JSON.stringify(under)}`)
    let focused = false
    for (let i = 0; i < 30 && !focused; i++) {
      await page.keyboard.press('Tab')
      focused = await page.evaluate(() => !!document.activeElement?.closest('.VPHomeHero .actions'))
    }
    assert(focused, 'Tab never reached the hero link')
    const after = await buttonRect(page)
    assert(after.y + after.height <= stack.y, `the focused button (bottom ${after.y + after.height}) is still under the dock (top ${stack.y})`)
    await context.close()
  },

  // A dock button keeps no focus after a click, so Space + drag still pans
  async 'space-drag-after-dock-click'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    await page.getByTestId('wb-dock').getByRole('button', { name: 'Pen', exact: true }).click()
    const before = await buttonRect(page)
    await page.mouse.move(EMPTY.x, EMPTY.y)
    await page.keyboard.down('Space')
    await drag(page, EMPTY, { x: EMPTY.x + 100, y: EMPTY.y })
    await page.keyboard.up('Space')
    const after = await buttonRect(page)
    const size = await page.evaluate(() => window.__canvasHome!.editor.document.size)
    assert(size === 0, `Space + drag with the pen drew ${size} shapes`)
    near(after.x - before.x, 100, 2, 'Space + drag moved the button')
    await context.close()
  },

  // The toolbar stays in the tab order when the focused command becomes unavailable
  async 'dock-keyboard-clear'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const dock = page.getByTestId('wb-dock')
    await page.evaluate(() => window.__canvasHome!.editor.setTool('pen'))
    await drag(page, EMPTY, { x: EMPTY.x + 120, y: EMPTY.y - 40 })
    await dock.getByRole('button', { name: 'Hand', exact: true }).focus()
    await page.keyboard.press('End')
    const last = await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))
    assert(last === 'Clear the board', `End moved focus to ${last}`)
    await page.keyboard.press('Enter')
    assert((await page.evaluate(() => window.__canvasHome!.editor.document.size)) === 0, 'Enter on Clear kept the stroke')
    await page.waitForTimeout(100)
    const inDock = await page.evaluate(() => !!document.activeElement?.closest('[data-testid="wb-dock"]'))
    assert(inDock, `after Clear focus fell to ${await page.evaluate(() => document.activeElement?.tagName)}`)
    const stops = await dock.locator(':scope > button[tabindex="0"]').count()
    assert(stops === 1, `${stops} toolbar buttons are in the tab order after Clear`)
    // Narrowing the window (no Clear button) keeps one button in the tab order
    await page.setViewportSize({ width: 500, height: 900 })
    await page.waitForTimeout(200)
    const narrowStops = await dock.locator(':scope > button[tabindex="0"]').count()
    assert(narrowStops === 1, `${narrowStops} toolbar buttons are in the tab order on a narrow window`)
    await context.close()
  },

  // Two tabs of the home page don't overwrite each other's drawings
  async 'drawing-syncs-tabs'(browser) {
    const { context, page: first } = await openHome(browser)
    const size = (page: Page) => page.evaluate(() => window.__canvasHome!.editor.document.size)
    const stroke = async (page: Page, dy: number) => {
      await page.evaluate(() => window.__canvasHome!.editor.setTool('pen'))
      await drag(page, { x: EMPTY.x, y: EMPTY.y + dy }, { x: EMPTY.x + 120, y: EMPTY.y + dy - 40 })
      await page.waitForTimeout(600)
    }
    await stroke(first, 0)
    const second = await context.newPage()
    await second.goto(siteUrl)
    await waitForCanvas(second)
    assert((await size(second)) === 1, `the second tab opened with ${await size(second)} shapes`)
    await stroke(second, -100)
    await first.waitForFunction(() => window.__canvasHome!.editor.document.size === 2, null, { timeout: 3000 }).catch(() => {})
    assert((await size(first)) === 2, `the first tab shows ${await size(first)} shapes after the second tab drew`)
    await stroke(first, -200)
    const saved = await first.evaluate(() => JSON.parse(localStorage.getItem('ue-too:home-whiteboard') ?? '{}').records?.length)
    assert(saved === 3, `${saved} shapes are saved after both tabs drew`)
    await context.close()
  },

  async 'dock-locales'(browser) {
    for (const [path, note] of [['ja/', '付箋'], ['zh-TW/', '便利貼']] as const) {
      const { context, page } = await openHome(browser, path)
      await waitForDock(page)
      assert(await page.getByTestId('wb-dock').getByRole('button', { name: note }).isVisible(), `${path} has no ${note} button`)
      await context.close()
    }
  },

  // The keyboard + mouse / trackpad switch beside the hint: sets the board's mode, changes the hint, is remembered
  async 'input-mode'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    const toggle = page.getByTestId('wb-input-mode')
    const checked = () => toggle.getAttribute('aria-checked')
    const hint = async () => (await page.getByTestId('wb-hint').textContent())?.trim()
    const mode = () => page.evaluate(() => window.__canvasHome!.inputMode())
    assert(await page.getByRole('switch', { name: 'Trackpad' }).isVisible(), 'there is no Trackpad switch')
    assert((await checked()) === 'false', `the switch opened ${await checked()}`)
    assert((await hint()) === 'Drag to pan · Scroll or pinch to zoom · Pick a tool to draw', `the keyboard + mouse hint is ${await hint()}`)

    // With the select tool a plain drag doesn't pan, so the Space + drag below has to be the board's
    await page.evaluate(() => window.__canvasHome!.editor.setTool('select'))
    await toggle.click()
    assert((await checked()) === 'true', 'clicking the switch did not turn it on')
    assert((await mode()) === 'trackpad', `the switch put the board in ${await mode()} mode`)
    assert((await hint()) === 'Swipe or drag to pan · Pinch to zoom · Pick a tool to draw', `the trackpad hint is ${await hint()}`)
    // It lets go of focus, so Space is the board's again
    const focused = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'))
    assert(focused !== 'wb-input-mode', 'the switch kept focus after a click')
    await page.mouse.move(EMPTY.x, EMPTY.y)
    await page.keyboard.press('Space')
    assert((await checked()) === 'true', 'Space flipped the switch after a click')
    const before = await camera(page)
    await page.keyboard.down('Space')
    await drag(page, EMPTY, { x: EMPTY.x + 100, y: EMPTY.y })
    await page.keyboard.up('Space')
    const after = await camera(page)
    assert(after.x !== before.x, `Space + drag after clicking the switch left the camera at ${JSON.stringify(after)}`)
    assert((await checked()) === 'true', 'Space + drag flipped the switch')

    await page.reload()
    await waitForCanvas(page)
    await waitForDock(page)
    assert((await checked()) === 'true', 'the switch forgot trackpad after a reload')
    assert((await mode()) === 'trackpad', `after a reload the board is in ${await mode()} mode`)

    // A drawing tool swaps the hint row for the style panel; Hand brings it back as it was
    const dock = page.getByTestId('wb-dock')
    await dock.getByRole('button', { name: 'Pen', exact: true }).click()
    assert(!(await toggle.isVisible()), 'the switch shows with a drawing tool')
    await dock.getByRole('button', { name: 'Hand', exact: true }).click()
    assert(await toggle.isVisible(), 'the switch did not come back with the hand tool')
    assert((await checked()) === 'true', 'the switch lost its state behind the style panel')

    await toggle.click()
    assert((await mode()) === 'kmt', `switching back left the board in ${await mode()} mode`)
    const saved = await page.evaluate(() => localStorage.getItem('ue-too:home-input-mode'))
    assert(saved === 'kmt', `the browser remembers ${saved}`)
    await context.close()
  },

  // On ordinary desktop windows the switch sits beside the hint, before and after a click
  // (the Japanese trackpad hint is the longest)
  async 'input-mode-row'(browser) {
    for (const [path, width] of [['', 1024], ['ja/', 1440], ['ja/', 1470]] as const) {
      const { context, page } = await openHome(browser, path, { viewport: { width, height: 800 } })
      await waitForDock(page)
      const toggle = page.getByTestId('wb-input-mode')
      for (const when of ['before', 'after'] as const) {
        const hint = await page.getByTestId('wb-hint').boundingBox()
        const box = await toggle.boundingBox()
        assert(hint && box && Math.abs(hint.y - box.y) < 1, `on ${path || 'en/'} at ${width}px the switch (${JSON.stringify(box)}) is not beside the hint (${JSON.stringify(hint)}) ${when} a click`)
        if (when === 'before') await toggle.click()
      }
      await context.close()
    }
  },

  // A touch screen that also has a trackpad (an iPad with a keyboard): the switch shows and the hint follows it
  async 'input-mode-hybrid'(browser) {
    const context = await browser.newContext({ viewport: { width: 1180, height: 820 } })
    await context.addInitScript(() => {
      const real = window.matchMedia.bind(window)
      window.matchMedia = (query: string) => (query === '(pointer: coarse)' || query === '(any-pointer: fine)' ? real('all') : real(query))
    })
    const page = await context.newPage()
    await page.goto(siteUrl)
    await waitForCanvas(page)
    await waitForDock(page)
    const hint = async () => (await page.getByTestId('wb-hint').textContent())?.trim()
    assert(await page.getByTestId('wb-input-mode').isVisible(), 'the switch is hidden on a touch screen with a trackpad')
    assert((await hint()) === 'Drag to pan · Scroll or pinch to zoom · Pick a tool to draw', `the keyboard + mouse hint is ${await hint()}`)
    await page.getByTestId('wb-input-mode').click()
    assert((await hint()) === 'Swipe or drag to pan · Pinch to zoom · Pick a tool to draw', `after switching to trackpad the hint is ${await hint()}`)
    await context.close()
  },

  // A narrow desktop window wraps the hint row rather than pushing anything off screen
  async 'input-mode-narrow'(browser) {
    const width = 360
    const { context, page } = await openHome(browser, '', { viewport: { width, height: 800 } })
    await waitForDock(page)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    assert(overflow === 0, `the page scrolls sideways by ${overflow}px`)
    for (const testId of ['wb-input-mode', 'wb-hint', 'wb-dock']) {
      const box = await page.getByTestId(testId).boundingBox()
      assert(box && box.x >= 0 && box.x + box.width <= width, `at ${width}px ${testId} is ${JSON.stringify(box)}`)
    }
    // Back to start still sits above the taller column
    await drag(page, { x: 180, y: 300 }, { x: 300, y: 380 })
    await page.waitForTimeout(100)
    const back = await backRect(page)
    const stack = await page.getByTestId('wb-stack').boundingBox()
    assert(back && stack && back.y + back.height <= stack.y, `Back to start (${JSON.stringify(back)}) overlaps the column (${JSON.stringify(stack)})`)
    await context.close()
  },

  // Touch-only devices have nothing to switch: no switch, and the touch hint
  async 'input-mode-phone'(browser) {
    const { context, page } = await openHome(browser, '', PHONE)
    await waitForDock(page)
    assert(!(await page.getByTestId('wb-input-mode').isVisible()), 'the input mode switch shows on a phone')
    const hint = (await page.getByTestId('wb-hint').textContent())?.trim()
    assert(hint === 'Drag to pan · Pinch to zoom · Pick a tool to draw', `the phone hint is ${hint}`)
    await context.close()
  },

  async 'input-mode-locales'(browser) {
    for (const [path, name] of [['ja/', 'トラックパッド'], ['zh-TW/', '觸控板']] as const) {
      const { context, page } = await openHome(browser, path)
      await waitForDock(page)
      assert(await page.getByRole('switch', { name }).isVisible(), `${path} has no ${name} switch`)
      await context.close()
    }
  },

  async 'text-typing'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    await page.getByTestId('wb-dock').getByRole('button', { name: 'Text', exact: true }).click()
    await page.mouse.click(EMPTY.x, EMPTY.y - 100)
    await page.keyboard.type('Hello')
    const text = () => page.evaluate(() => (window.__canvasHome!.editor.document.all()[0] as { text?: string } | undefined)?.text)
    assert((await text()) === 'Hello', `the text shape holds ${await text()}`)
    await page.keyboard.press('Escape')
    assert(!(await page.evaluate(() => window.__canvasHome!.editor.getState().editingText)), 'Escape did not end editing')
    await context.close()
  },

  async 'back-pill-above-dock'(browser) {
    const { context, page } = await openHome(browser)
    await waitForDock(page)
    await drag(page, EMPTY, { x: EMPTY.x + 300, y: EMPTY.y - 150 })
    await page.waitForTimeout(100)
    const pill = await backRect(page)
    const stack = await page.getByTestId('wb-stack').boundingBox()
    assert(pill && stack, 'the pill or the dock is missing')
    assert(pill.y + pill.height <= stack.y, `the pill (bottom ${pill.y + pill.height}) overlaps the dock (top ${stack.y})`)
    await context.close()
  },

  // The drawing follows the site's light and dark themes
  async 'whiteboard-theme'(browser) {
    const { context, page } = await openHome(browser)
    const ink = () => page.evaluate(() => window.__canvasHome!.editor.getTheme().colors.ink)
    const toggle = () => page.locator('.VPNavBarAppearance .VPSwitchAppearance').click()
    const first = await ink()
    await toggle()
    await page.waitForTimeout(300)
    const second = await ink()
    await toggle()
    await page.waitForTimeout(300)
    const third = await ink()
    const inks = [first, second].sort()
    assert(inks[0] === '#1e1e1e' && inks[1] === '#e8e8e0', `inks were ${first} and ${second}`)
    assert(third === first, `the ink didn't switch back: ${third}`)
    await context.close()
  },

  async 'failed-import'(browser) {
    const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } })
    await context.route(/\/chunks\/canvas-home\.[^/]*\.js$/, route => route.abort())
    await expectFallback(context)
  },

  async 'old-browser'(browser) {
    const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } })
    // Safari before 18 has no context.reset(), which the board calls every frame
    await context.addInitScript(() => {
      delete (CanvasRenderingContext2D.prototype as Partial<CanvasRenderingContext2D>).reset
    })
    await expectFallback(context)
  },

  async 'draw-error'(browser) {
    const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } })
    await context.addInitScript(() => {
      CanvasRenderingContext2D.prototype.fillText = () => {
        throw new Error('fillText failed')
      }
    })
    const errors = await expectFallback(context)
    assert(errors.length <= 2, `the failing frame kept running: ${errors.length} errors`)
  },

  async 'no-javascript'(browser) {
    const context = await browser.newContext({ viewport: { width: 1400, height: 1000 }, javaScriptEnabled: false })
    const page = await context.newPage()
    await page.goto(siteUrl)
    const box = await page.locator('.VPHomeHero h1').boundingBox()
    assert(box && box.width > 100, `the HTML hero is hidden without JavaScript: ${JSON.stringify(box)}`)
    assert(!(await page.locator('canvas.canvas-home').isVisible()), 'the empty canvas shows without JavaScript')
    await context.close()
  },
}

async function startPreviewServer() {
  const server = Bun.spawn(['bunx', 'vitepress', 'preview', '--port', '4173'], { stdout: 'ignore', stderr: 'inherit' })
  const deadline = Date.now() + TIMEOUT
  while (Date.now() < deadline) {
    const ok = await fetch(siteUrl).then(r => r.ok, () => false)
    if (ok) return server
    await Bun.sleep(250)
  }
  server.kill()
  throw new Error(`vitepress preview did not serve ${siteUrl}; run \`bunx vitepress build\` first`)
}

// --only a,b runs just those checks
const onlyFlag = process.argv.indexOf('--only')
const only = onlyFlag === -1 ? null : new Set(process.argv[onlyFlag + 1]?.split(','))
const selected = Object.entries(checks).filter(([name]) => !only || only.has(name))

const server = urlFlag === -1 ? await startPreviewServer() : null
const browser = await launchBrowser()
let failed = 0
for (const [name, run] of selected) {
  try {
    await run(browser)
    console.log(`✓ ${name}`)
  } catch (error) {
    failed++
    console.log(`✗ ${name}: ${error instanceof Error ? error.message : error}`)
  }
}
await browser.close()
server?.kill()

console.log(`${selected.length - failed} of ${selected.length} page checks passed`)
process.exit(failed > 0 ? 1 : 0)
