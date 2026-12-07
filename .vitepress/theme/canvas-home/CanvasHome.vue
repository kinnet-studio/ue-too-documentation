<script setup lang="ts">
/**
 * The home page canvas (see canvas-home.ts). The stock VitePress hero stays in
 * the page, visually hidden (custom.css), for screen readers, search engines
 * and keyboard users: its links are what a click on the canvas activates, and
 * focusing one draws a focus ring on the canvas.
 */
import { useData } from 'vitepress'
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { CanvasHomeHandle } from './canvas-home'
import type { HeroContent } from './hero-layout'
import { loadInputMode, saveInputMode } from './input-mode'
import { backLabel, canvasHome, inputMode } from './state'
import { whiteboardTheme } from './whiteboard-theme'
import type { BoardSaver } from './whiteboard-storage'

interface HeroFrontmatter {
  name?: string
  text?: string
  tagline?: string
  actions?: { text?: string; theme?: string }[]
}

const HINTS: Record<'en' | 'ja' | 'zh-TW', { fine: string; touch: string }> = {
  en: {
    fine: 'Drag to pan · Scroll or pinch to zoom · Pick a tool to draw',
    touch: 'Drag to pan · Pinch to zoom · Pick a tool to draw',
  },
  ja: {
    fine: 'ドラッグで移動 · スクロールかピンチでズーム · ツールを選んで描く',
    touch: 'ドラッグで移動 · ピンチでズーム · ツールを選んで描く',
  },
  'zh-TW': {
    fine: '拖曳平移 · 滾輪或雙指縮放 · 選擇工具開始畫',
    touch: '拖曳平移 · 雙指縮放 · 選擇工具開始畫',
  },
}

// The drawing dock loads with the canvas, so other pages never download the whiteboard
const WhiteboardDock = defineAsyncComponent(() => import('./WhiteboardDock.vue'))

const { frontmatter, isDark, lang } = useData()
const canvasEl = ref<HTMLCanvasElement>()
let handle: CanvasHomeHandle | null = null
let saver: BoardSaver | null = null
// Where the drawing and the input mode are kept, or null where storage is blocked
let store: Storage | null = null
// Stops reloading the drawing when another tab saves it
let stopWatching = () => {}
let unmounted = false

// Leaving the page saves what a pending save hasn't yet
const flushDrawing = () => saver?.flush()

// The drawing's colours follow the site's theme; read once the theme's CSS has applied
function theme() {
  const brand = getComputedStyle(document.documentElement).getPropertyValue('--vp-c-brand-1').trim()
  return whiteboardTheme(isDark.value, brand, getComputedStyle(document.body).fontFamily)
}

const hintText = computed(() => hint(lang.value))

function hint(lang: string): string {
  const locale = lang.startsWith('ja') ? 'ja' : lang === 'zh-TW' ? 'zh-TW' : 'en'
  return HINTS[locale][matchMedia('(pointer: coarse)').matches ? 'touch' : 'fine']
}

// Hero frontmatter is rendered as HTML, so it may hold tags and entities
function plain(html: string | undefined): string {
  if (!html) return ''
  return new DOMParser().parseFromString(html, 'text/html').body.textContent?.trim() ?? ''
}

function content(): HeroContent {
  const hero = (frontmatter.value.hero ?? {}) as HeroFrontmatter
  return {
    name: plain(hero.name),
    text: plain(hero.text),
    tagline: plain(hero.tagline),
    actions: (hero.actions ?? []).map(action => ({
      text: plain(action.text),
      theme: action.theme === 'alt' || action.theme === 'sponsor' ? 'alt' : 'brand',
    })),
  }
}

function heroLinks(): HTMLAnchorElement[] {
  return [...document.querySelectorAll<HTMLAnchorElement>('.VPHomeHero .actions a')]
}

// Activating the real link keeps VitePress's routing and the link's own target
function activate(index: number, newTab: boolean) {
  const link = heroLinks()[index]
  if (!link) return
  if (newTab) window.open(link.href, '_blank', 'noopener')
  else link.click()
}

function onFocusIn(event: FocusEvent) {
  const index = heroLinks().indexOf(event.target as HTMLAnchorElement)
  if (index >= 0) handle?.setFocused(index)
}

function onFocusOut(event: FocusEvent) {
  if (heroLinks().includes(event.target as HTMLAnchorElement)) handle?.setFocused(-1)
}

// Shows the HTML hero instead of the canvas (custom.css)
function fallBack(error: unknown) {
  console.error(error)
  handle = null
  canvasHome.value = null
  document.documentElement.classList.add('canvas-home-failed')
}

onMounted(async () => {
  document.documentElement.classList.add('canvas-home')
  document.addEventListener('focusin', onFocusIn)
  document.addEventListener('focusout', onFocusOut)
  try {
    const [{ mountCanvasHome }, storage] = await Promise.all([
      import('./canvas-home'),
      import('./whiteboard-storage'),
    ])
    if (unmounted || !canvasEl.value) return
    store = storage.browserStorage()
    const drawing = storage.loadBoard(store)
    inputMode.value = loadInputMode(store)
    handle = mountCanvasHome(canvasEl.value, {
      content: content(),
      backLabel: backLabel(lang.value),
      document: drawing,
      theme: theme(),
      inputMode: inputMode.value,
      onActivate: activate,
      onError: fallBack,
    })
    canvasHome.value = handle
    saver = storage.saveBoard(drawing, store)
    stopWatching = storage.watchSaves(saver)
    window.addEventListener('pagehide', flushDrawing)
  } catch (error) {
    fallBack(error)
  }
})

watch(isDark, () => nextTick(() => handle?.refreshTheme(theme())))
// The dock's switch sets the mode; the board follows it and the browser remembers it
watch(inputMode, mode => {
  handle?.setInputMode(mode)
  saveInputMode(store, mode)
})
watch([() => frontmatter.value.hero, lang], () => handle?.setContent(content(), backLabel(lang.value)))

onBeforeUnmount(() => {
  unmounted = true
  window.removeEventListener('pagehide', flushDrawing)
  stopWatching()
  saver?.flush()
  saver?.dispose()
  saver = null
  handle?.destroy()
  handle = null
  canvasHome.value = null
  document.removeEventListener('focusin', onFocusIn)
  document.removeEventListener('focusout', onFocusOut)
  document.documentElement.classList.remove('canvas-home', 'canvas-home-failed')
})
</script>

<template>
  <canvas ref="canvasEl" class="canvas-home" data-testid="canvas-home" aria-hidden="true"></canvas>
  <WhiteboardDock v-if="canvasHome" :hint="hintText" />
</template>

<style scoped>
.canvas-home {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 0;
  display: block;
  width: 100vw;
  height: 100vh;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}
</style>
