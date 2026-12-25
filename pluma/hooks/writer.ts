import { argument, CODE_ARG, drawable, tint } from './code'
import { heredocs } from './feather'
import type { Row } from '../types'

const WIDEST = 160

/** One tool call's code as it streams in. */
export type Writer = {
  readonly tool: string
  json: string
  path: string
  /** Lines the model has finished, colored. */
  rows: Row[]
  /** The line under the pen. */
  live: Row
  open?: string
}

export const writer = (tool: string): Writer => ({ tool, json: '', path: '', rows: [], live: [] })

const cut = (line: string): string => (line.length > WIDEST ? `${line.slice(0, WIDEST - 1)}…` : line)

/** Reads what has arrived: colors only the lines finished since the last call. */
export function advance(w: Writer): void {
  const code = argument(w.json, CODE_ARG[w.tool] ?? '')
  // A shell command is named by the file it writes, if it writes one.
  w.path = drawable(
    w.tool === 'Bash'
      ? (heredocs(code ?? '').pop()?.path ?? 'Terminal')
      : (argument(w.json, 'file_path') ?? argument(w.json, 'notebook_path') ?? w.tool),
  )
  if (code === undefined) return

  const lines = drawable(code).split('\n')
  for (let i = w.rows.length; i < lines.length - 1; i++) {
    // What a long line leaves open is read from all of it, also when only its start shows.
    const line = lines[i] ?? ''
    const { row, open } = tint(line, w.open)
    w.rows.push(line.length > WIDEST ? tint(cut(line), w.open).row : row)
    w.open = open
  }
  w.live = tint(cut(lines[lines.length - 1] ?? ''), w.open).row
}

/** Closes the writer: the last line it wrote stays under the pen. */
export function finish(w: Writer): void {
  advance(w)
  while (w.live.length === 0 && w.rows.length > 0) w.live = w.rows.pop() ?? []
}
