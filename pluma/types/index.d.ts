export type Kind = 'plain' | 'key' | 'call' | 'text' | 'number' | 'note'
export type Row = readonly (readonly [kind: Kind, text: string])[]

export type Phase = 'idle' | 'thinking' | 'answering' | 'writing' | 'running'

/** What is under the pen now; it stays on show until the next call writes. */
export type Live = {
  phase: Phase
  /** The file, or '' for a command. */
  path: string
  /** The last finished lines, oldest first. */
  rows: Row[]
  /** The line being written. */
  line: Row
  /** Lines so far, the one being written included. */
  count: number
  isFailed: boolean
}

/** One file: a barb per line, each a string of kinds along its columns. */
export type Feather = { path: string; lines: number; barbs: string[] }

declare module 'claude-code' {
  interface PluginState {
    pluma: { live: Shaped<Live>; wing: Shaped<Feather[]> }
  }
}
