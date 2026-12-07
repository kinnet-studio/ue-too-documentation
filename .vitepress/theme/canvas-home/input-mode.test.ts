import { describe, expect, test } from 'bun:test'
import { INPUT_MODE_KEY, loadInputMode, saveInputMode } from './input-mode'

function memoryStorage(): Storage {
  const items = new Map<string, string>()
  return {
    get length() {
      return items.size
    },
    clear: () => items.clear(),
    getItem: key => items.get(key) ?? null,
    key: index => [...items.keys()][index] ?? null,
    removeItem: key => void items.delete(key),
    setItem: (key, value) => void items.set(key, value),
  }
}

// Storage that throws, like blocked site data
function throwingStorage(): Storage {
  const fail = () => {
    throw new DOMException('blocked', 'SecurityError')
  }
  return { ...memoryStorage(), getItem: fail, setItem: fail }
}

describe('input mode', () => {
  test('is keyboard + mouse until the visitor picks', () => {
    expect(loadInputMode(null)).toBe('kmt')
    expect(loadInputMode(memoryStorage())).toBe('kmt')
  })

  test('remembers the choice under its key', () => {
    const storage = memoryStorage()
    saveInputMode(storage, 'trackpad')
    expect(storage.getItem(INPUT_MODE_KEY)).toBe('trackpad')
    expect(loadInputMode(storage)).toBe('trackpad')
    saveInputMode(storage, 'kmt')
    expect(loadInputMode(storage)).toBe('kmt')
  })

  test('reads anything else as keyboard + mouse', () => {
    const storage = memoryStorage()
    for (const junk of ['mouse', '', 'TBD', 'Trackpad']) {
      storage.setItem(INPUT_MODE_KEY, junk)
      expect(loadInputMode(storage)).toBe('kmt')
    }
  })

  test('works without storage', () => {
    expect(loadInputMode(throwingStorage())).toBe('kmt')
    expect(() => saveInputMode(throwingStorage(), 'trackpad')).not.toThrow()
    expect(() => saveInputMode(null, 'trackpad')).not.toThrow()
  })
})
