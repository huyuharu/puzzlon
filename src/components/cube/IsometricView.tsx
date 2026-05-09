import type { CubePuzzle } from '../../types/puzzle'

// アイソメトリック定数
const TW = 20   // タイルの半幅
const TH = 10   // タイルの半高
const CH = 22   // キューブ側面の高さ

// 各面の色（上面が明るく、左面が最も暗い）
const C_TOP   = '#8878FF'
const C_RIGHT = '#5252BB'
const C_LEFT  = '#333388'
const C_EDGE  = '#0F1117'

interface Props { puzzle: CubePuzzle }

export function IsometricView({ puzzle }: Props) {
  const { grid, gridSize: { cols, rows } } = puzzle

  // 全キューブをリスト化
  const cubes: Array<{ col: number; row: number; z: number }> = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      for (let z = 0; z < grid[row][col]; z++) {
        cubes.push({ col, row, z })
      }
    }
  }

  // 奥→手前、下→上 の順に描画（画家のアルゴリズム）
  cubes.sort((a, b) => {
    const d = (a.col + a.row) - (b.col + b.row)
    return d !== 0 ? d : a.z - b.z
  })

  // グリッドサイズに応じてoriginを動的計算
  const originX = 150
  const originY = 180 + (cols + rows - 4) * 5  // グリッドサイズで微調整

  return (
    <div style={{ width: '100%', maxWidth: 320, margin: '0 auto' }}>
      <svg viewBox="0 0 300 300" style={{ width: '100%', height: 'auto', display: 'block' }}>
        {/* 背景グリッド（フロア） */}
        {Array.from({ length: rows }, (_, row) =>
          Array.from({ length: cols }, (_, col) => (
            <FloorTile key={`f-${col}-${row}`} col={col} row={row} originX={originX} originY={originY} />
          ))
        )}
        {/* キューブ */}
        {cubes.map(({ col, row, z }) => (
          <IsoCube key={`${col}-${row}-${z}`} col={col} row={row} z={z} originX={originX} originY={originY} />
        ))}
      </svg>
    </div>
  )
}

function screenPos(col: number, row: number, z: number, ox: number, oy: number) {
  return {
    cx: ox + (col - row) * TW,
    cy: oy + (col + row) * TH - z * CH,
  }
}

function IsoCube({ col, row, z, originX, originY }: {
  col: number; row: number; z: number; originX: number; originY: number
}) {
  const { cx, cy } = screenPos(col, row, z, originX, originY)

  const topPts   = `${cx},${cy} ${cx+TW},${cy+TH} ${cx},${cy+TH*2} ${cx-TW},${cy+TH}`
  const leftPts  = `${cx-TW},${cy+TH} ${cx-TW},${cy+TH+CH} ${cx},${cy+TH*2+CH} ${cx},${cy+TH*2}`
  const rightPts = `${cx},${cy+TH*2} ${cx},${cy+TH*2+CH} ${cx+TW},${cy+TH+CH} ${cx+TW},${cy+TH}`

  return (
    <>
      <polygon points={leftPts}  fill={C_LEFT}  stroke={C_EDGE} strokeWidth={0.8} />
      <polygon points={rightPts} fill={C_RIGHT} stroke={C_EDGE} strokeWidth={0.8} />
      <polygon points={topPts}   fill={C_TOP}   stroke={C_EDGE} strokeWidth={0.8} />
    </>
  )
}

function FloorTile({ col, row, originX, originY }: {
  col: number; row: number; originX: number; originY: number
}) {
  const { cx, cy } = screenPos(col, row, 0, originX, originY)
  const pts = `${cx},${cy} ${cx+TW},${cy+TH} ${cx},${cy+TH*2} ${cx-TW},${cy+TH}`
  return <polygon points={pts} fill="#1A1A30" stroke="#2A2A50" strokeWidth={0.5} />
}
