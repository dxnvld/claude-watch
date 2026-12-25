import type { Kind } from '../types'

export const GROUND = '#F4D06F'
export const INK = '#14202B'
export const WET = '#FF6A3D'
export const HORN = '#F3EAD9'
export const SLATE = '#465460'

/** Code on the ground, and on the dark line under the pen. */
export const ON_GROUND: Record<Kind, string> = {
  plain: INK, call: INK, key: '#1546B0', text: '#992B0A', number: '#6A4A00', note: SLATE,
}
export const ON_INK: Record<Kind, string> = {
  plain: '#F4F8FA', call: '#F4F8FA', key: '#9DBDFF', text: '#FFB091', number: '#F0CE7A', note: '#B4C3CD',
}
/** Pigment on a feather, by the letter of its barb. */
export const PIGMENT: Record<string, string> = {
  p: '#F2F5F3', k: '#3F7BFF', t: WET, n: '#F0B429', c: '#7E93A3',
}

/** The color `share` of the way into the ground. */
export const faded = (color: string, share: number): string => {
  const at = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16)
  return `#${[1, 3, 5].map(i => Math.round(at(color, i) + (at(GROUND, i) - at(color, i)) * share).toString(16).padStart(2, '0')).join('')}`
}
