import type { Scale, Shape } from '../../types/puzzle'

interface Props {
  scale: Scale
  shapes: Shape[]
  questionIds: string[]
  index: number
}

const CX = 140
const BEAM_Y = 65
const TILT = 18
const LEFT_X = 55
const RIGHT_X = 225
const CHAIN = 60
const PAN_W = 32
const R = 12
const GAP1 = 15   // 2個並び時のオフセット
const GAP2 = 26   // 3個並び時のオフセット

function beamEnds(relation: Scale['relation']) {
  if (relation === 'left')  return { lx: LEFT_X, ly: BEAM_Y + TILT, rx: RIGHT_X, ry: BEAM_Y - TILT }
  if (relation === 'right') return { lx: LEFT_X, ly: BEAM_Y - TILT, rx: RIGHT_X, ry: BEAM_Y + TILT }
  return { lx: LEFT_X, ly: BEAM_Y, rx: RIGHT_X, ry: BEAM_Y }
}

function ShapeEl({ id, cx, cy, shapes, questionIds }: {
  id: string; cx: number; cy: number; shapes: Shape[]; questionIds: string[]
}) {
  const isQ = questionIds.includes(id)
  const shape = shapes.find(s => s.id === id)
  const fill = isQ ? '#35355A' : (shape?.color ?? '#888')

  const icon = (() => {
    switch (id) {
      case 'circle':
        return <circle cx={cx} cy={cy} r={R} fill={fill} />
      case 'square':
        return <rect x={cx - R} y={cy - R} width={R * 2} height={R * 2} rx={2} fill={fill} />
      case 'triangle':
        return <polygon points={`${cx},${cy - R} ${cx - R},${cy + R * 0.75} ${cx + R},${cy + R * 0.75}`} fill={fill} />
      case 'diamond':
        return <polygon points={`${cx},${cy - R} ${cx + R},${cy} ${cx},${cy + R} ${cx - R},${cy}`} fill={fill} />
      case 'star': {
        const pts = Array.from({ length: 10 }, (_, i) => {
          const a = (i * Math.PI) / 5 - Math.PI / 2
          const r = i % 2 === 0 ? R : R * 0.42
          return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
        }).join(' ')
        return <polygon points={pts} fill={fill} />
      }
      default:
        return <circle cx={cx} cy={cy} r={R} fill={fill} />
    }
  })()

  return (
    <>
      {icon}
      {isQ && (
        <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="middle"
              fill="#D0D0F0" fontSize={10} fontWeight="bold">?</text>
      )}
    </>
  )
}

function PanItems({ items, panX, panY, shapes, questionIds }: {
  items: string[]; panX: number; panY: number; shapes: Shape[]; questionIds: string[]
}) {
  const cy = panY - R - 5
  const offsets =
    items.length === 1 ? [0] :
    items.length === 2 ? [-GAP1, GAP1] :
    [-GAP2, 0, GAP2]
  return (
    <>
      {items.map((id, i) => (
        <ShapeEl key={i} id={id} cx={panX + offsets[i]} cy={cy} shapes={shapes} questionIds={questionIds} />
      ))}
    </>
  )
}

export function BalanceScale({ scale, shapes, questionIds, index }: Props) {
  const { lx, ly, rx, ry } = beamEnds(scale.relation)
  const lpY = ly + CHAIN
  const rpY = ry + CHAIN
  const label = scale.relation === 'balanced' ? '釣り合い'
              : scale.relation === 'left'     ? '左が重い' : '右が重い'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>天秤 {index + 1}</span>
      {/* width="100%" maxWidth で小画面でも縮む */}
      <svg viewBox="0 0 280 175" style={{ display: 'block', width: '100%', maxWidth: 220 }}>
        <line x1={CX} y1={BEAM_Y} x2={CX} y2={155} stroke="#3A3A60" strokeWidth={5} strokeLinecap="round" />
        <rect x={CX - 22} y={155} width={44} height={7} rx={3} fill="#3A3A60" />
        <polygon points={`${CX - 13},155 ${CX + 13},155 ${CX},140`} fill="#4A4A80" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#7070B0" strokeWidth={5} strokeLinecap="round" />
        <circle cx={CX} cy={BEAM_Y} r={5} fill="#9090C0" />
        <line x1={lx} y1={ly} x2={lx} y2={lpY} stroke="#555580" strokeWidth={2} />
        <line x1={rx} y1={ry} x2={rx} y2={rpY} stroke="#555580" strokeWidth={2} />
        <line x1={lx - PAN_W} y1={lpY} x2={lx + PAN_W} y2={lpY} stroke="#8888AA" strokeWidth={4} strokeLinecap="round" />
        <line x1={rx - PAN_W} y1={rpY} x2={rx + PAN_W} y2={rpY} stroke="#8888AA" strokeWidth={4} strokeLinecap="round" />
        <PanItems items={scale.left}  panX={lx} panY={lpY} shapes={shapes} questionIds={questionIds} />
        <PanItems items={scale.right} panX={rx} panY={rpY} shapes={shapes} questionIds={questionIds} />
        <text x={CX} y={172} textAnchor="middle" fill="#5050A0" fontSize={10}>{label}</text>
      </svg>
    </div>
  )
}
