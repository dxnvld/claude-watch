import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, TurnStepChunk } from 'claude-code'

import { CODE_ARG } from './code'
import { feather, heredocs } from './feather'
import { GROUND } from './palette'
import { band, pane } from './view'
import { advance, finish, writer } from './writer'
import type { Writer } from './writer'
import type { Feather, Live } from '../types'

const PANE = 'pluma'
const FRAME_MS = 120
const ROWS = 24
const FEATHERS = 18
// A shell command that ran and failed later on still wrote its files; a refused one did not.
const RAN = /^Exit code \d/

const IDLE: Live = { phase: 'idle', path: '', rows: [], line: [], count: 0, isFailed: false }

const live = atom({ plugin: 'pluma', key: 'live' } as const, IDLE, { shape: 'live-1' })
const wing = atom({ plugin: 'pluma', key: 'wing' } as const, [], { shape: 'wing-1' })

/** The files a finished call left on disk. */
async function written($: EngineInterface, tool: string, input: Record<string, unknown>): Promise<Feather[]> {
  const path = String(input.file_path)
  if (tool === 'Write') return [feather(path, String(input.content))]
  if (tool === 'Edit') return [feather(path, await $.fs.read(path))]
  if (tool === 'Bash') {
    const command = String(input.command)
    const folder = command.split('<<')[0]?.match(/(?:^|[;&\n]\s*)cd\s+(\/[^\s;&|]*)/)?.[1] ?? (await $.session.cwd())
    return Promise.all(
      heredocs(command).filter(file => file.isWhole).map(async file => {
        const at = /^[/$~]/.test(file.path) ? file.path : `${folder}/${file.path.replace(/^\.\//, '')}`
        // From the disk: a heredoc may only add to its file.
        return feather(at, await $.fs.read(at).catch(() => file.code))
      }),
    )
  }
  return []
}

/** One feather a file, the newest last; only those the wing draws keep their barbs. */
const grow = (list: Feather[], fresh: Feather[]): Feather[] =>
  [...list, ...fresh]
    .filter((one, i, all) => all.findLastIndex(other => other.path === one.path) === i)
    .map((one, i, all) => (i < all.length - FEATHERS ? { ...one, barbs: [] } : one))

let view = IDLE
// Whose code is on show while it streams: one call at a time, also with agents writing beside it.
let stage: Writer | undefined
let isDue = false
let running = 0
// The loops at work, main and agents: at rest is when none is, also after an interrupt or a late agent.
const loops = new Set<string>()

function look(w: Writer): void {
  // A call names its file and the text it replaces before its code: until then the last one stays.
  if (w.rows.length + w.live.length === 0) return
  view = { ...view, path: w.path, rows: w.rows.slice(-ROWS), line: w.live, count: w.rows.length + 1 }
}

/** Draws soon, never awaited: the replies stream through here. */
function show($: EngineInterface, patch: Partial<Live> = {}): void {
  view = { ...view, ...patch }
  if (isDue) return
  isDue = true
  $.clock.after(FRAME_MS, () => {
    isDue = false
    if (stage) {
      advance(stage)
      look(stage)
    }
    void update($, live, () => view).catch(() => {})
  })
}

function leave($: EngineInterface, w: Writer | undefined): void {
  if (w === undefined || w !== stage) return
  stage = undefined
  finish(w)
  look(w)
  show($)
}

/** Takes in one piece of a reply; answers the call being written, if any. */
function follow($: EngineInterface, w: Writer | undefined, chunk: TurnStepChunk): Writer | undefined {
  if (chunk.kind === 'engine') return w
  if (chunk.kind === 'input') {
    if (w === undefined) return w
    w.json += chunk.json
    stage ??= w
    if (stage === w) show($, { phase: 'writing', isFailed: false })
    return w
  }
  leave($, w)
  const phase = chunk.kind === 'thinking' ? 'thinking' : chunk.kind === 'text' ? 'answering' : undefined
  if (phase !== undefined && phase !== view.phase && stage === undefined) show($, { phase, isFailed: false })
  return chunk.kind === 'tool' && chunk.name in CODE_ARG ? writer(chunk.name) : undefined
}

export const register: Register = on => {
  on('turn.step', async function* ($, e, next) {
    loops.add(e.agentId ?? '')
    if (view.phase === 'idle') show($, { phase: 'thinking', isFailed: false })
    const stream = next(e)
    let mine: Writer | undefined
    try {
      for await (const chunk of stream) {
        try {
          mine = follow($, mine, chunk)
        } catch {
          // A drawing must never cost the person their reply.
        }
        yield chunk
      }
      return await stream.result
    } finally {
      leave($, mine)
    }
  })

  on('tool.call', async ($, e, next) => {
    running += 1
    show($, { phase: 'running', isFailed: false })
    let isFailed = true
    try {
      const ran = await next(e)
      isFailed = ran.deny !== undefined || ran.isError === true
      if (!isFailed || RAN.test(ran.text ?? '')) {
        const input = e as unknown as Record<string, unknown>
        void written($, e.tool, input)
          .then(fresh => (fresh.length > 0 ? update($, wing, list => grow(list ?? [], fresh)) : undefined))
          .catch(() => {})
      }
      return ran
    } finally {
      running -= 1
      if (running === 0) show($, loops.size > 0 ? { phase: 'thinking', isFailed: isFailed && e.tool in CODE_ARG } : { phase: 'idle', isFailed: false })
    }
  })

  on('turn.complete', ($, e, next) => {
    loops.delete(e.agentId ?? '')
    if (loops.size === 0) show($, { phase: 'idle', isFailed: false })
    return next(e)
  })

  on('session.start', async ($, e, next) => {
    await $.command.register({ name: PANE, description: 'Abre Pluma: el código que Claude escribe, en vivo' })
    void $.ui.open({ id: PANE, title: 'Pluma', placement: 'widget', backgroundColor: GROUND })
    void recall($).catch(() => {})
    return next(e)
  })

  on('command.run', { command: PANE }, async $ => {
    await $.ui.open({ id: PANE, title: 'Pluma', backgroundColor: GROUND })
    return { text: 'Pluma está abierta.' }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) =>
    // The terminal names an Svg and draws none of it.
    pane(e.surface === 'terminal' ? { ...$.ui.resolve(e), Svg: undefined } : $.ui.resolve(e), e.props, e.viewport, await read($, live), await read($, wing)),
  )

  // The desktop app floats the pane as a widget; the phone keeps it in a sheet, so the pen shows here too.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const now = await read($, live)
    if (e.surface !== 'mobile' || e.props.hasSurvey || now.phase === 'idle' || now.count === 0) return next(e)
    return band($.ui.resolve(e), e.props, now)
  })
}

/** The files written before the mod was there, out of the conversation. */
async function recall($: EngineInterface): Promise<void> {
  if ((await read($, wing)).length > 0) return
  const past = new Map<string, Feather>()
  // The newest first: a file edited many times is read and colored once.
  for (const call of (await $.session.messages()).flatMap(message => message.toolUses).reverse()) {
    if (call.text === undefined || (call.isError && !RAN.test(call.text)) || past.has(String(call.input.file_path))) continue
    for (const one of (await written($, call.tool, call.input).catch(() => [])).reverse()) {
      if (!past.has(one.path)) past.set(one.path, one)
    }
  }
  if (past.size > 0) await update($, wing, list => grow([...past.values()].reverse(), list ?? []))
}
