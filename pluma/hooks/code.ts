import type { Kind, Row } from '../types'

// The argument of each tool that holds the code it writes.
export const CODE_ARG: Record<string, string> = {
  Write: 'content',
  Edit: 'new_string',
  NotebookEdit: 'new_source',
  Bash: 'command',
  Workflow: 'script',
}

/** One string argument out of a tool call's JSON, whole or cut anywhere. */
export function argument(json: string, name: string): string | undefined {
  const start = json.match(new RegExp(`[{,]\\s*"${name}"\\s*:\\s*"`))
  if (start?.index === undefined) return undefined

  const rest = json.slice(start.index + start[0].length)
  const whole = rest.match(/^(?:[^"\\]+|\\u[0-9a-f]{4}|\\[^u])*/i)?.[0] ?? ''
  try {
    // A high surrogate at the cut waits for its other half.
    return (JSON.parse(`"${whole}"`) as string).replace(/[\ud800-\udbff]$/, '')
  } catch {
    return undefined
  }
}

const KEYWORDS = new Set(
  ('import from export default const let var function return if else elif for while do in of new class extends ' +
    'implements interface type enum async await yield try catch except finally raise throw with as def lambda pass ' +
    'break continue switch case not and or is None True False null undefined true false self this static public ' +
    'private readonly void fn struct impl match pub mod use go func package defer then fi done esac echo export local ' +
    'select where insert update delete create table set').split(' '),
)
const CLOSER: Record<string, string> = { '/*': '*/', '<!--': '-->', '"""': '"""', "'''": "'''", '`': '`' }
const LEX =
  /((?<![^\s({[,;])\/\*|<!--)|((?<!:)\/\/.*|#(?=[\s!]|$).*)|((?<!\w)[rbfu]{0,2}(?:"""|'''|"|')|`)|((?<![\w.])\d[\w.]*)|([a-z_$][\w$]*)|\s+|./giu

function endOf(line: string, from: number, closer: string): number {
  for (let i = from; i < line.length; i++) {
    if (line[i] === '\\') i++
    else if (line.startsWith(closer, i)) return i + closer.length
  }
  return -1
}

/**
 * One line as colored spans. `open` is what an earlier line left open (a
 * docstring, a block comment) and comes back for the next line.
 */
// shortcut: one lexer for every language, so `//` in Python reads as a comment; give it the path if that shows.
export function tint(line: string, open?: string): { row: Row; open?: string } {
  const row: [Kind, string][] = []
  const push = (kind: Kind, text: string) => {
    const last = row[row.length - 1]
    if (last && (last[0] === kind || text.trim() === '')) last[1] += text
    else row.push([kind, text])
  }
  let at = 0
  if (open !== undefined) {
    const end = endOf(line, 0, open)
    const kind = open === '`' ? 'text' : 'note'
    if (end < 0) return { row: line === '' ? [] : [[kind, line]], open }
    push(kind, line.slice(0, end))
    at = end
  }
  LEX.lastIndex = at
  for (let m = LEX.exec(line); m !== null; m = LEX.exec(line)) {
    const [token, block, note, quote, number, word] = m
    const opener = block ?? quote
    if (opener !== undefined) {
      const mark = opener.replace(/^[rbfu]+/i, '')
      // Triple quotes are nearly always a docstring.
      const kind = quote !== undefined && mark.length < 3 ? 'text' : 'note'
      const end = endOf(line, m.index + token.length, CLOSER[mark] ?? mark)
      push(kind, line.slice(m.index, end < 0 ? undefined : end))
      if (end < 0) return CLOSER[mark] === undefined ? { row } : { row, open: CLOSER[mark] }
      LEX.lastIndex = end
    } else if (note !== undefined) push('note', token)
    else if (number !== undefined) push('number', token)
    else if (word === undefined) push('plain', token)
    else if (KEYWORDS.has(word)) push('key', token)
    else push(line[m.index + token.length] === '(' ? 'call' : 'plain', token)
  }
  return { row }
}

/** What a surface can draw: tabs as spaces, no control characters. */
export const drawable = (text: string): string =>
  text.replace(/\t/g, '  ').replace(/\r\n?/g, '\n').replace(/[\x00-\x09\x0b-\x1f\x7f-\x9f]/g, '')
