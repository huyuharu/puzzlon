import type { CubePuzzle, Difficulty } from '../types/puzzle'

interface CubeConfig {
  cols: number
  rows: number
  minH: number
  maxH: number
  minDistinctHeights: number
}

const CONFIGS: Record<Difficulty, CubeConfig> = {
  1: { cols: 3, rows: 3, minH: 1, maxH: 3, minDistinctHeights: 2 },
  2: { cols: 4, rows: 3, minH: 1, maxH: 4, minDistinctHeights: 3 },
  3: { cols: 4, rows: 4, minH: 1, maxH: 5, minDistinctHeights: 4 },
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateCubePuzzle(difficulty: Difficulty): CubePuzzle {
  const cfg = CONFIGS[difficulty]

  for (let attempt = 0; attempt < 100; attempt++) {
    const grid: number[][] = Array.from({ length: cfg.rows }, () =>
      Array.from({ length: cfg.cols }, () => randomInt(cfg.minH, cfg.maxH))
    )

    const heights = grid.flat()
    const distinct = new Set(heights).size

    // バリエーション不足はスキップ（全同一高さは自明すぎる）
    if (distinct < cfg.minDistinctHeights) continue

    const answer = heights.reduce((s, h) => s + h, 0)
    return { grid, answer, gridSize: { cols: cfg.cols, rows: cfg.rows } }
  }

  return fallback(difficulty)
}

function fallback(difficulty: Difficulty): CubePuzzle {
  const grids: Record<Difficulty, number[][]> = {
    1: [[1,3,2],[2,1,3],[3,2,1]],
    2: [[1,4,2,3],[3,1,4,2],[2,3,1,4]],
    3: [[1,4,2,5],[3,1,5,2],[2,4,1,3],[5,2,3,1]],
  }
  const grid = grids[difficulty]
  const rows = grid.length, cols = grid[0].length
  return { grid, answer: grid.flat().reduce((s, h) => s + h, 0), gridSize: { cols, rows } }
}
