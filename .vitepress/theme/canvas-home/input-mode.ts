/**
 * Remembers whether the visitor pans and zooms the home page canvas with a
 * keyboard and mouse or a trackpad: one key in localStorage, shared by every
 * locale and docs version of the site, like the drawing.
 */
import type { KmtInputMode } from '@ue-too/board'

export const INPUT_MODE_KEY = 'ue-too:home-input-mode'

/** The remembered mode; keyboard + mouse until the visitor picks, or when storage can't be read */
export function loadInputMode(storage: Storage | null): KmtInputMode {
  try {
    const saved = storage?.getItem(INPUT_MODE_KEY)
    if (saved === 'kmt' || saved === 'trackpad') return saved
  } catch {
    // Blocked site data: keyboard + mouse
  }
  return 'kmt'
}

/** Remembers the mode; where storage is blocked or full, it lasts for the page */
export function saveInputMode(storage: Storage | null, mode: KmtInputMode): void {
  try {
    storage?.setItem(INPUT_MODE_KEY, mode)
  } catch {
    // Remembered for this page only
  }
}
