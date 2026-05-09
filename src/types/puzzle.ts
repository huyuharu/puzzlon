export interface PuzzleDefinition {
  id: string
  title: string
  description: string
  emoji: string
  accentColor: string
  path: string
  available: boolean
}

export type Difficulty = 1 | 2 | 3

// ── 天秤パズル ──────────────────────────────────────
export interface Shape {
  id: string
  symbol: string
  color: string
}

export type ScaleRelation = 'left' | 'right' | 'balanced'

export interface Scale {
  left: string[]
  right: string[]
  relation: ScaleRelation
}

export interface BalancePuzzle {
  shapes: Shape[]
  weights: Record<string, number>
  questionIds: string[]            // 上級は2要素
  scales: Scale[]
  answers: Record<string, number>  // questionId → 正解の重さ
}

// ── 立体キューブパズル ──────────────────────────────
export interface CubePuzzle {
  grid: number[][]                 // [row][col] = 列の高さ（filled-to-top）
  answer: number                   // 合計キューブ数
  gridSize: { cols: number; rows: number }
}
