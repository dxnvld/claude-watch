import { expect, mock, test } from 'claude-code/testing'

import { tint } from '../hooks/code'
import { feather, heredocs } from '../hooks/feather'

const PROPS = { title: 'Pluma', isFocused: false, bodyColumns: 48, placement: 'dock', scroll: { offset: 0, bodyRows: 36 }, view: {} } as const
const PANE = { plugin: 'pluma', component: 'Pane', requestId: 'pluma', props: PROPS } as const
const BAND = { plugin: 'pluma', component: 'AbovePrompt', requestId: 'band', props: { bodyColumns: 48, hasSurvey: false, isCollapsed: false, isWorking: true, maxRows: 8, scroll: PROPS.scroll, view: {} } } as const
const FILE = { file_path: '/x/src/sol.ts', content: '// luz\nconst a = "2026"\n\nexport const f = (n: number) => n * 2\n' }

/** The engine under the mod: a turn that streams `pieces` of one call, a conversation, a clock. */
function engine(on: any, past: unknown[] = [], disk: Record<string, string> = {}) {
  const clock = mock.clock(on)
  on('command.register', () => ({ value: { command: 'pluma' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.cwd', () => ({ value: '/x' }))
  on('fs.read', (_: unknown, e: any) => {
    if (!(e.path in disk)) throw new Error('ENOENT')
    return { value: disk[e.path] }
  })
  on('session.messages', () => ({ value: past }))
  on('session.start', (_: unknown, e: any) => ({ cwd: e.cwd }))
  on('turn.complete', () => ({ text: '' }))
  on('tool.call', (_: unknown, e: any) => (/fails|false/.test(e.command ?? e.file_path) ? { result: {}, isError: true, text: 'Exit code 1' } : { result: {} }))
  on('turn.step', async function* (_: unknown, e: any) {
    const [name, ...pieces] = e.model.split('\u0001')
    yield { kind: 'tool', index: 0, id: 'a', name, ref: 1 }
    for (const json of pieces) yield { kind: 'input', index: 0, json, ref: 2 }
    return { turnId: e.turnId, index: 0, answer: '', toolUses: [] }
  })
  return clock
}
const step = ($: any, ...call: string[]) => $.turn.step({ turnId: 't', index: 0, model: call.join('\u0001'), messageCount: 1 })
const words = async (ui: any): Promise<string> => (await ui.findAll({ type: 'Text' })).map((one: any) => one.text).join('\n')

test('the code shows while it streams, and the file becomes a feather', async ($, on) => {
  const clock = engine(on)
  await $.session.start({ cwd: '/', surface: 'mobile', isInteractive: true })
  const ui = await $.ui.mount({ ...PANE, surface: 'mobile' })
  const json = JSON.stringify(FILE), cut = json.indexOf('const f') + 7
  let seen = 0
  for await (const _ of step($, 'Write', json.slice(0, cut), json.slice(cut))) {
    if (++seen !== 2) continue
    await clock.advance(200)
    const half = await words(ui)
    expect(half).toContain('export const f')
    expect(half).not.toContain('n * 2')
    expect(half).toContain('Escribiendo')
  }
  expect(seen).toBe(3)

  await $.tool.call({ tool: 'Write', ...FILE })
  await clock.advance(200)
  expect(await words(ui)).toContain('n * 2')
  expect((await ui.find({ type: 'Svg' }))?.props?.alt).toContain('sol.ts')
  await ui.unmount()
})

test('a call with no code yet leaves the last one on show, and a failure says so', async ($, on) => {
  const clock = engine(on)
  await $.session.start({ cwd: '/', surface: 'mobile', isInteractive: true })
  for await (const _ of step($, 'Write', JSON.stringify(FILE))) void _
  for await (const _ of step($, 'Edit', '{"file_path":"/x/otro.ts","old_string":"abc')) void _
  await clock.advance(200)
  const ui = await $.ui.mount({ ...BAND, surface: 'mobile' })
  expect(await words(ui)).toContain('sol.ts')

  await $.tool.call({ tool: 'Bash', command: 'false' })
  await clock.advance(200)
  expect(await words(ui)).toContain('Falló')
  await ui.unmount()

  await $.turn.complete({ turnId: 't', text: '', reason: 'aborted' } as never)
  await clock.advance(200)
  const rest = await $.ui.mount({ ...PANE, surface: 'mobile' })
  expect(await words(rest)).toContain('En reposo')
  await rest.unmount()
})

test('files written before the mod came are in the wing, on every surface', async ($, on) => {
  const clock = engine(on, [
    { role: 'assistant', text: '', toolUses: [{ tool_use_id: '1', tool: 'Write', input: FILE, text: 'ok' }] },
    { role: 'assistant', text: '', toolUses: [{ tool_use_id: '2', tool: 'Bash', input: { command: "cat > a/luna.sh <<'E'\necho luna\nE" }, text: '' }] },
  ])
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await clock.advance(200)
  for (const surface of ['mobile', 'desktop', 'vscode', 'terminal'] as const) {
    for (const placement of ['dock', 'widget'] as const) {
      const ui = await $.ui.mount({ ...PANE, props: { ...PROPS, placement }, surface })
      expect(await words(ui)).toContain('2 archivos, 5 líneas')
      await ui.unmount()
    }
  }
})

test('a shell command names the files it writes, and nothing else', () => {
  const names = (command: string) => heredocs(command).map(file => file.path)
  expect(names("cat > a/luna.sh <<'E'\nx\nE")).toEqual(['a/luna.sh'])
  expect(names("cat <<'E' > luna.ts\nx\nE")).toEqual(['luna.ts'])
  expect(names("sudo tee /etc/n.conf > /dev/null <<'E'\nx\nE")).toEqual(['/etc/n.conf'])
  expect(names('cat > "/x/my app/a.ts" <<E\nx\nE')).toEqual(['/x/my app/a.ts'])
  expect(names("cat > a <<'E'\n1\nE\ncat >> b <<'E'\n2\nE")).toEqual(['a', 'b'])
  expect(names("cat > setup.sh <<'E'\ncat > /etc/motd <<X\nhi\nX\nE")).toEqual(['setup.sh'])
  expect(names("python3 - > out.json <<'PY'\nprint(1)\nPY")).toEqual([])
  expect(names("git commit -m \"$(cat <<'E'\nmsg\nE\n)\"")).toEqual([])
  expect(heredocs("cat > a <<'E'\nhalf").map(file => file.isWhole)).toEqual([false])
})

test('a file counts once, as long as it is on disk, also when its command failed', async ($, on) => {
  const long = 'x\n'.repeat(200)
  const clock = engine(on, [], { '/x/src/sol.ts': `${long}y\n`, '/x/check.js': 'a\nb\n' })
  await $.session.start({ cwd: '/x', surface: 'mobile', isInteractive: true })
  await $.tool.call({ tool: 'Write', file_path: '/x/src/sol.ts', content: long })
  await $.tool.call({ tool: 'Bash', command: "cat >> src/sol.ts <<'E'\ny\nE" })
  await $.tool.call({ tool: 'Bash', command: "cat > check.js <<'E'\na\nb\nE\nnode fails.js" })
  await clock.advance(200)
  const ui = await $.ui.mount({ ...PANE, surface: 'mobile' })
  expect(await words(ui)).toContain('2 archivos, 203 líneas')
  await ui.unmount()
})

test('work shows from the start of a turn, and only code can fail beside its file', async ($, on) => {
  const clock = engine(on)
  await $.session.start({ cwd: '/x', surface: 'mobile', isInteractive: true })
  for await (const _ of step($, 'Read', '{}')) void _
  await clock.advance(200)
  const ui = await $.ui.mount({ ...PANE, surface: 'mobile' })
  expect(await words(ui)).toContain('Pensando')
  for await (const _ of step($, 'Write', JSON.stringify(FILE))) void _
  await $.tool.call({ tool: 'Read', file_path: '/x/fails.md' })
  await clock.advance(200)
  expect(await words(ui)).not.toContain('Falló')
  await ui.unmount()
})

test('a glob opens no comment, and a megabyte takes no time', () => {
  expect(tint('rm -rf dist/*').open).toBe(undefined)
  expect(tint('/* nota').open).toBe('*/')
  const start = Date.now()
  const big = feather('/x/big.json', '  "nombre": "valor", // nota 123\n'.repeat(60_000))
  expect(big.lines).toBe(60_000)
  expect(big.barbs.length <= 110).toBe(true)
  expect(Date.now() - start < 500).toBe(true)
})
