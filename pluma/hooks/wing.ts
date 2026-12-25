import { SLOTS } from './feather'
import { GROUND, HORN, INK, PIGMENT } from './palette'
import type { Feather } from '../types'

type Point = readonly [x: number, y: number]

/** Where the wing hangs in its drawing, and how it opens. Sizes are in pixels, angles in degrees from upright. */
export type Pose = {
  width: number
  height: number
  root: Point
  from: number
  to: number
  /** How far the longest feather goes, as a share of the room above the root. */
  reach: number
  /** The most barbs a feather draws, and the pixels between two fine ones. */
  detail: number
  pitch: number
}

const UNITS = 4
const BARE = 0.13

/** A path in whole units and relative steps: a wing has to fit in one Svg. */
class Pen {
  d = ''
  #x = 0
  #y = 0
  #step([x, y]: Point, isControl = false): string {
    const a = Math.round(x * UNITS), b = Math.round(y * UNITS)
    const step = `${a - this.#x}${b - this.#y < 0 ? '' : ' '}${b - this.#y}`
    if (!isControl) [this.#x, this.#y] = [a, b]
    return step
  }
  move(p: Point) { this.d += (this.d ? 'm' : 'M') + this.#step(p) }
  line(p: Point) { this.d += `l${this.#step(p)}` }
  curve(control: Point, p: Point) { this.d += `q${this.#step(control, true)} ${this.#step(p)}` }
}

const runs = (barb: string) => [...barb.matchAll(/([a-z])\1*/g)].map(m => [m.index, m.index + m[0].length, m[1] ?? 'p'] as const)

/** One feather, growing up from 0,0: the first line at the tip, the last at the foot. */
function draw(all: string[], length: number, wide: number, bend: number, { detail, pitch }: Pose): string {
  const step = Math.ceil(all.length / detail)
  const barbs = all.filter((_, i) => i % step === 0)
  const n = barbs.length
  const spine = (s: number): Point => [bend * length * s * s, -length * s]
  const breadth = (u: number) =>
    wide * (1 - (1 - Math.min(u / 0.42, 1)) ** 2.4) ** 0.6 * (1 - 0.3 * Math.max(0, (u - 0.6) / 0.4) ** 2)
  // u runs from the tip to the foot, t from the shaft to the edge.
  const at = (u: number, t: number, side: number): Point => {
    const s = 1 - u * (1 - BARE)
    const [x, y] = spine(s)
    const slope = 2 * bend * s, m = Math.hypot(slope, 1), a = slope / m, b = -1 / m
    const w = breadth(u) * (side < 0 ? 0.7 : 1)
    const up = w * (0.75 * t + 0.55 * t * t) * (0.3 + 0.7 * (1 - (1 - Math.min(u / 0.34, 1)) ** 2))
    return [x - b * side * w * t + a * up, y + a * side * w * t + b * up]
  }

  // In a short file one line is a band of fine barbs.
  const fine = Math.max(1, Math.round((length * (1 - BARE)) / n / pitch))
  const pigments: Record<string, Pen> = {}
  let vane = ''
  for (const side of [1, -1]) {
    const edge = new Pen()
    edge.move(spine(1))
    barbs.forEach((barb, i) => {
      if (barb.trim() === '') {
        edge.line(at((i + 0.5) / n, 0.3, side))
        edge.line(at((i + 1) / n, 1, side))
        return
      }
      const cuts = Math.ceil(fine / 4)
      for (let j = 1; j <= cuts; j++) edge.line(at((i + j / cuts) / n, 1, side))
      for (let j = 0; j < fine; j++) {
        const u = (i + (j + 0.5) / fine) / n
        for (const [from, to, letter] of runs(barb)) {
          const a = at(u, from / SLOTS, side), z = at(u, to / SLOTS, side), m = at(u, (from + to) / 2 / SLOTS, side)
          const pen = (pigments[letter] ??= new Pen())
          pen.move(a)
          if (to - from > SLOTS / 4) pen.curve([2 * m[0] - (a[0] + z[0]) / 2, 2 * m[1] - (a[1] + z[1]) / 2], z)
          else pen.line(z)
        }
      }
    })
    for (const t of [1, 0.75, 0.5, 0.25]) edge.line(at(1.02, t, side))
    edge.line(spine(BARE))
    vane += `${edge.d}z`
  }

  const foot = Math.min(2.2, 0.8 + length / 240)
  const rim = (sign: number) => Array.from({ length: 9 }, (_, k): Point => {
    const [x, y] = spine(k / 8)
    return [x + sign * (foot + ((0.35 - foot) * k) / 8), y]
  })
  const shaft = new Pen()
  ;[...rim(-1), ...rim(1).reverse()].forEach((p, i) => (i === 0 ? shaft.move(p) : shaft.line(p)))

  const width = Math.max(1.9, ((length * (1 - BARE)) / n / fine) * UNITS * 0.6).toFixed(1)
  return (
    `<path d="${vane}" fill="url(#g)" stroke="${GROUND}" stroke-width="${1.6 * UNITS}" paint-order="stroke" stroke-linejoin="round"/>` +
    `<g fill="none" stroke-width="${width}">` +
    Object.entries(pigments).map(([letter, pen]) => `<path d="${pen.d}" stroke="${PIGMENT[letter]}"/>`).join('') +
    `</g><path d="${shaft.d}z" fill="${HORN}" stroke="${INK}" stroke-width="1.6"/>`
  )
}

/** Every file as one wing: the long ones behind, the short ones over them, the newest swinging into its place. */
export function wing(files: Feather[], pose: Pose): string {
  const { width, height, root, from, to, reach } = pose
  const radians = Math.PI / 180
  const longest = reach * Math.min(root[1] / Math.cos(from * radians), (width - root[0]) / Math.sin(from * radians))
  const most = Math.max(...files.map(file => file.lines))
  const newest = files[files.length - 1]
  const spread = Math.min(to - from, 13 * (files.length - 1))
  const body = [...files]
    .sort((a, b) => b.lines - a.lines)
    .map((file, rank) => {
      const angle = from + (files.length > 1 ? (spread * rank) / (files.length - 1) : 0)
      const room = (width - root[0]) / Math.sin(angle * radians)
      const length = Math.min(room, longest * (0.24 + 0.76 * Math.sqrt(file.lines / most)))
      const wide = longest * 0.135 * (0.45 + (0.55 * length) / longest)
      return `<g transform="rotate(${angle.toFixed(1)})"><g${file === newest ? ' class="n"' : ''}>${draw(file.barbs, length, wide, 0.14, pose)}</g></g>`
    })
    .join('')
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width * UNITS} ${height * UNITS}">` +
    `<defs><linearGradient id="g" y2=".25"><stop offset=".1" stop-color="${INK}"/><stop offset=".62" stop-color="#1A3142"/><stop offset="1" stop-color="#2A536B"/></linearGradient></defs>` +
    '<style>.n{animation:s 1.4s cubic-bezier(.2,.9,.3,1)}.w{animation:b 9s ease-in-out infinite alternate}@keyframes s{from{transform:rotate(38deg) scale(.7)}}@keyframes b{to{transform:rotate(-1.2deg)}}@media(prefers-reduced-motion:reduce){.n,.w{animation:none}}</style>' +
    `<g transform="translate(${root[0] * UNITS} ${root[1] * UNITS})"><g class="w">${body}</g></g></svg>`
  )
}
