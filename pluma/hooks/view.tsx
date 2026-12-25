import type { ElementTable, RenderViewport } from 'claude-code'

import { barb, SLOTS } from './feather'
import { faded, GROUND, HORN, INK, ON_GROUND, ON_INK, SLATE, WET } from './palette'
import { wing } from './wing'
import type { Feather, Kind, Live, Phase, Row } from '../types'

type Table = Pick<ElementTable<'mobile'>, 'Box' | 'Text'> & Partial<Pick<ElementTable<'mobile'>, 'Svg'>>
type Seat = { bodyColumns: number; placement?: string }

const STATE: Record<Phase, string> = {
  idle: 'En reposo',
  thinking: 'Pensando',
  answering: 'Respondiendo',
  writing: 'Escribiendo',
  running: 'Ejecutando',
}
// What a cell measures in the wing's own pixels. The drawing takes the width it gets, so only the ratio counts.
const CELL = 8
const LINE = 18
const PAD = 1
const SVG_MOST = 118_000
/** The letters of a barb, as the kinds the text is colored by. */
const KIND: Record<string, Kind> = { p: 'plain', k: 'key', t: 'text', n: 'number', c: 'note' }

const count = (n: number, one: string, many: string) =>
  `${String(n).replace(/\B(?=(\d{3})+$)/g, '.')} ${n === 1 ? one : many}`

/** The end of a row that fits `room` letters: the newest are never the ones to go. */
export function tail(row: Row, room: number): Row {
  let left = room
  const kept: [Kind, string][] = []
  for (const [kind, text] of [...row].reverse()) {
    if (left <= 0) break
    kept.unshift([kind, text.slice(-left)])
    left -= text.length
  }
  return left < 0 && kept[0] ? [[kept[0][0], `…${kept[0][1].slice(1)}`], ...kept.slice(1)] : kept
}

function parts({ Box, Text, Svg }: Table, columns: number, vane: number) {
  // The quill runs down beside the code: one row's piece of it.
  const quill = Svg ? (
    <Box width={0.8} flexShrink={0} backgroundColor={INK} paddingX={0.12}>
      <Box flexGrow={1} backgroundColor={HORN} />
    </Box>
  ) : (
    <Text color={HORN}>│</Text>
  )

  // A line's own barb, mirrored to the left of the quill: its whole length shows, also when its text is cut.
  const hatch = (row: Row, fade: number) => {
    const slots = barb(row)
    const marks: [color: string, text: string][] = []
    for (let i = Math.ceil((slots.length * vane) / SLOTS) - 1; i >= 0; i--) {
      const letter = slots.slice(Math.floor((i * SLOTS) / vane), Math.ceil(((i + 1) * SLOTS) / vane)).trim()[0]
      const color = letter === undefined ? '#FFFFFF' : faded(ON_GROUND[KIND[letter] ?? 'plain'], fade)
      const last = marks[marks.length - 1]
      if (last?.[0] === color) last[1] += '╲'
      else marks.push([color, '╲'])
    }
    return marks.map(([color, text]) => <Text color={color}>{text}</Text>)
  }

  const line = (row: Row, age: number) => {
    const fade = Math.min(0.25, Math.max(0, age - 7) * 0.05)
    return (
      <Box flexDirection="row" height={1}>
        <Box width={vane} flexShrink={0} justifyContent="flex-end" alignItems="center">
          <Text mono size="caption" maxLines={1} wrap="clip">{hatch(row, fade)}</Text>
        </Box>
        <Box width={0.5} flexShrink={0} />
        {quill}
        <Box flexGrow={1} flexShrink={1} paddingLeft={1} alignItems="center" overflow="hidden">
          <Text mono size="footnote" maxLines={1} wrap="truncate-end">
            {row.length === 0 ? ' ' : row.map(([kind, text]) => <Text color={faded(ON_GROUND[kind], fade)}>{text}</Text>)}
          </Text>
        </Box>
      </Box>
    )
  }

  // The line under the pen: the one dark band.
  const pen = (live: Live) => (
    <Box flexDirection="row">
      <Box width={vane} flexShrink={0} justifyContent="flex-end" alignItems="center">
        <Text size={live.count > 999 ? 'body' : vane < 6 ? 'heading' : 'title'} weight="bold" tabular color={INK} maxLines={1}>{live.count}</Text>
      </Box>
      <Box width={0.5} flexShrink={0} />
      {quill}
      <Box flexGrow={1} flexShrink={1} backgroundColor={INK} paddingLeft={1} paddingY={0.25} overflow="hidden">
        <Text mono maxLines={1} wrap="clip">
          {tail(live.line, columns - vane - 5).map(([kind, text]) => <Text color={ON_INK[kind]}>{text}</Text>)}
          {live.phase === 'writing' ? <Text backgroundColor={WET}> </Text> : ' '}
        </Text>
      </Box>
    </Box>
  )

  const name = (path: string, size: 'heading' | 'body') => {
    const [folder, file] = [path.split('/').slice(-2, -1)[0], path.split('/').pop()]
    return (
      // The file first: what is cut is the folder. On its own ground, as the widget lays it over the wing.
      <Text size={size} color={SLATE} backgroundColor={GROUND} maxLines={1} wrap="truncate-end">
        <Text weight="bold" color={INK}>{file}</Text>{folder ? ` ${folder}/` : ''}
      </Text>
    )
  }

  const state = (live: Live, isLoud = false) => (
    <Box flexShrink={0}><Text size={isLoud ? 'heading' : 'footnote'} weight={isLoud ? 'bold' : 'regular'} color={live.isFailed ? ON_GROUND.text : isLoud ? INK : SLATE} maxLines={1}>
      {live.isFailed ? 'Falló' : STATE[live.phase]}
    </Text></Box>
  )

  return { line, pen, name, state }
}

// The pane draws again with every few letters, the wing only with a new file.
let drawn = { key: '', source: '' }
function picture(files: Feather[], columns: number, rows: number, root: number, isAtRest: boolean): string {
  const newest = files[files.length - 1]
  const key = [columns, rows, root, isAtRest, files.length, newest?.path, newest?.lines, newest?.barbs.join()].join('|')
  if (drawn.key !== key) {
    const width = Math.round(columns * CELL), height = Math.round(rows * LINE)
    // Upright in a tall room, leaning out in a wide one; a small tile crops the longest tips.
    const isTile = height < 150
    const lean = height > width ? 6 : isTile ? (isAtRest ? 56 : 46) : 40 - Math.min(12, files.length)
    let source = ''
    // Fewer barbs until it fits: past its limit a surface refuses the whole pane.
    for (let sparse = 1; source === '' || (source.length > SVG_MOST && sparse < 20); sparse *= 1.3) {
      source = wing(files, {
        width,
        height,
        root: [root * CELL, height - (isAtRest ? Math.min(48, height * 0.16) : 3)],
        from: lean,
        to: isAtRest ? 75 : 72,
        reach: isTile ? 1.3 : 1,
        detail: (isAtRest ? 100 : 50) / sparse,
        pitch: (isAtRest ? 3.2 : 3.6) * sparse,
      })
    }
    drawn = { key, source }
  }
  return drawn.source
}

export function pane(ui: Table, seat: Seat, viewport: RenderViewport | undefined, live: Live, files: Feather[]) {
  const { Box, Text, Svg } = ui
  const columns = Math.max(20, seat.bodyColumns)
  const isSmall = seat.placement === 'widget'
  const rows = isSmall ? 10 : Math.max(12, viewport?.rows ?? 34)
  const vane = isSmall || columns < 40 ? 5 : 7
  const root = PAD + vane + 0.9
  const { line, pen, name, state } = parts(ui, columns, vane)
  const feathers = files.filter(file => file.barbs.length > 0)
  const isAtRest = live.phase === 'idle' || live.count === 0

  const art = (tall: number) =>
    Svg && feathers.length > 0 ? (
      <Svg source={picture(feathers, columns, tall, root, isAtRest)} alt={`Un ala de ${count(feathers.length, 'pluma', 'plumas')}, una por archivo: ${feathers.map(file => file.path.split('/').pop()).join(', ')}`} />
    ) : null

  if (isAtRest) {
    const total = files.reduce((sum, file) => sum + file.lines, 0)
    return (
      <Box mono flexDirection="column" backgroundColor={GROUND} width="100%" minHeight={rows} justifyContent="space-between">
        {art(Math.min(rows - 3, columns * 0.72)) ?? (
          <Box paddingX={2} paddingTop={1}>
            <Text color={INK}>Cada archivo que escriba será una pluma.</Text>
          </Box>
        )}
        <Box flexDirection="row" justifyContent="space-between" alignItems="center" gap={1} paddingX={2} paddingY={0.5}>
          {state(live, true)}
          {files.length > 0 ? (
            <Text size="footnote" color={SLATE} maxLines={1}>
              {`${count(files.length, 'archivo', 'archivos')}, ${count(total, 'línea', 'líneas')}`}
            </Text>
          ) : null}
        </Box>
      </Box>
    )
  }

  if (isSmall) {
    const past = live.rows.slice(-3)
    return (
      <Box mono flexDirection="column" backgroundColor={GROUND} width="100%" minHeight={rows} justifyContent="space-between">
        <Box flexDirection="column">
          {art(5.4)}
          <Box position={feathers.length > 0 ? 'absolute' : 'relative'} right={1} top={feathers.length > 0 ? 3 : 0} flexDirection="column" alignItems="flex-end">
            {name(live.path, 'body')}
            {state(live)}
          </Box>
        </Box>
        <Box flexDirection="column" paddingLeft={PAD}>
          {past.map((row, i) => line(row, past.length - i))}
          {pen(live)}
        </Box>
      </Box>
    )
  }

  const tall = Svg && feathers.length > 0 ? Math.min(columns * 0.36, rows * 0.44) : 0
  const past = live.rows.slice(-Math.max(3, Math.floor(rows - tall - 4.5)))
  return (
    <Box mono flexDirection="column" backgroundColor={GROUND} width="100%" minHeight={rows}>
      {tall > 0 ? art(tall) : null}
      <Box flexDirection="column" paddingLeft={PAD}>
        {past.map((row, i) => line(row, past.length - i))}
        {pen(live)}
      </Box>
      <Box flexDirection="row" justifyContent="space-between" alignItems="center" gap={1} paddingX={2} paddingY={0.75}>
        {name(live.path, 'heading')}
        {state(live)}
      </Box>
    </Box>
  )
}

/** The pen alone, over the phone's prompt. */
export function band(ui: Table, seat: Seat & { maxRows: number }, live: Live) {
  const { Box } = ui
  const { line, pen, name, state } = parts(ui, seat.bodyColumns, 5)
  const past = live.rows.slice(-Math.max(1, Math.min(2, seat.maxRows - 3)))
  return (
    <Box mono flexDirection="column" backgroundColor={GROUND} width="100%" paddingTop={0.25}>
      <Box flexDirection="row" justifyContent="space-between" alignItems="center" gap={1} paddingX={1}>
        {name(live.path, 'body')}
        {state(live)}
      </Box>
      <Box flexDirection="column">
        {past.map((row, i) => line(row, past.length - i))}
        {pen(live)}
      </Box>
    </Box>
  )
}
