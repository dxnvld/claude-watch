import { drawable, tint } from './code'
import type { Feather, Kind, Row } from '../types'

export const SLOTS = 12
const COLUMNS = 88
const BARBS = 110
const LETTER: Record<Kind, string> = { plain: 'p', call: 'p', key: 'k', text: 't', number: 'n', note: 'c' }

/** A line as one letter for each slot along its barb; a space is no code. */
export function barb(row: Row): string {
  const slots: Record<string, number>[] = []
  let column = 0
  for (const [kind, text] of row) {
    const letter = LETTER[kind]
    for (const char of text) {
      if (column >= COLUMNS) break
      const at = Math.floor((column++ / COLUMNS) * SLOTS)
      if (char === ' ') continue
      const slot = (slots[at] ??= {})
      // Names weigh less, so a short keyword or string still shows.
      slot[letter] = (slot[letter] ?? 0) + (letter === 'p' ? 0.6 : 1)
    }
  }
  return Array.from(slots, slot => (slot ? (Object.entries(slot).sort((a, b) => b[1] - a[1])[0]?.[0] ?? ' ') : ' ')).join('')
}

/** A whole file as a feather. */
export function feather(path: string, code: string): Feather {
  const lines = drawable(code).replace(/\n$/, '').split('\n')
  // shortcut: past 110 lines a barb stands for several, and shows the first; grow BARBS if long files look thin.
  const step = Math.ceil(lines.length / BARBS)
  const isDrawn = (_: string, i: number) => i % step === 0
  // shortcut: past 2000 lines only the drawn ones are colored, each by itself: a megabyte would hold the replies for seconds.
  const isLong = lines.length > 2000
  let open: string | undefined
  const barbs = (isLong ? lines.filter(isDrawn) : lines).map(line => {
    const tinted = tint(line.slice(0, 400), open)
    open = isLong ? undefined : tinted.open
    return barb(tinted.row)
  })
  return { path: drawable(path), lines: lines.length, barbs: isLong ? barbs : barbs.filter(isDrawn) }
}

// Takes a body in whole, so what it holds is never read as shell; one still streaming in is not whole.
const HEREDOC = /^(.*?)(?<!<)<<-?\s*(['"]?)([\w.-]+)\2(.*)\n([\s\S]*?)(?:(^\t*\3$)|(?![\s\S]))/gm
const INTO = /.*(?:\btee\s+(?:-a\s+)?|\bcat\b[^|;&]*?>>?\s*)((?:"[^"]*"|'[^']*'|[^\s'"<>|&;])+)/

/** The files a shell command writes with a heredoc. */
export const heredocs = (command: string): { path: string; code: string; isWhole: boolean }[] =>
  [...command.matchAll(HEREDOC)].flatMap(([, before = '', , , after = '', code = '', end]) => {
    const path = `${before} ${after}`.match(INTO)?.[1]?.replace(/['"]/g, '')
    return path && !path.startsWith('/dev/') ? [{ path, code, isWhole: end !== undefined }] : []
  })
