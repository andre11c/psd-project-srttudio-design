export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function isCoarsePointer(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(hover: none), (pointer: coarse)').matches
}

export type EffectLevel = 'full' | 'lite' | 'off'

export function getEffectLevel(): EffectLevel {
  if (typeof window === 'undefined') return 'full'
  if (prefersReducedMotion()) return 'off'
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  if (nav.connection?.saveData) return 'lite'
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4) return 'lite'
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) return 'lite'
  if (window.innerWidth < 768) return 'lite'
  return 'full'
}

export function canUseWebGL(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}
