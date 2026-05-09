import type { Shape, Scale, BalancePuzzle, Difficulty, ScaleRelation } from '../types/puzzle'

export const SHAPES: Shape[] = [
  { id: 'circle',   symbol: '●', color: '#FF6B6B' },
  { id: 'square',   symbol: '■', color: '#4ECBA8' },
  { id: 'triangle', symbol: '▲', color: '#F0C060' },
  { id: 'diamond',  symbol: '◆', color: '#A99CF5' },
  { id: 'star',     symbol: '★', color: '#FF9F43' },
]

interface DiffConfig {
  numShapes: number
  numScales: number
  maxPerSide: number
  maxWeight: number
  numUnknowns: number
  qualityFilter: boolean
}

const CONFIGS: Record<Difficulty, DiffConfig> = {
  1: { numShapes: 3, numScales: 2, maxPerSide: 2, maxWeight: 7,  numUnknowns: 1, qualityFilter: false },
  2: { numShapes: 4, numScales: 4, maxPerSide: 3, maxWeight: 12, numUnknowns: 1, qualityFilter: true  },
  3: { numShapes: 5, numScales: 5, maxPerSide: 3, maxWeight: 15, numUnknowns: 2, qualityFilter: true  },
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function sumItems(items: string[], weights: Record<string, number>): number {
  return items.reduce((sum, id) => sum + weights[id], 0)
}

function getRelation(l: number, r: number): ScaleRelation {
  if (l > r) return 'left'
  if (r > l) return 'right'
  return 'balanced'
}

// 質問図形がひとつだけ単体でパンに乗っていたら自明（直読みできる）
function isTriviallyEasy(questionIds: string[], scales: Scale[]): boolean {
  return scales.some(scale => {
    const lAloneQ = scale.left.length === 1  && questionIds.includes(scale.left[0])
    const rAloneQ = scale.right.length === 1 && questionIds.includes(scale.right[0])
    return lAloneQ || rAloneQ
  })
}

// 解の一意性を確認（1〜2変数対応）
function hasUniqueSolution(
  questionIds: string[],
  scales: Scale[],
  weights: Record<string, number>,
  maxW: number
): boolean {
  if (questionIds.length === 1) {
    let count = 0
    const qid = questionIds[0]
    for (let w = 1; w <= maxW; w++) {
      const test = { ...weights, [qid]: w }
      if (scales.every(s => getRelation(sumItems(s.left, test), sumItems(s.right, test)) === s.relation)) {
        count++
        if (count > 1) return false
      }
    }
    return count === 1
  }

  // 2変数: 15×15 = 225通りを全列挙
  const [q1, q2] = questionIds
  let count = 0
  for (let w1 = 1; w1 <= maxW; w1++) {
    for (let w2 = 1; w2 <= maxW; w2++) {
      const test = { ...weights, [q1]: w1, [q2]: w2 }
      if (scales.every(s => getRelation(sumItems(s.left, test), sumItems(s.right, test)) === s.relation)) {
        count++
        if (count > 1) return false
      }
    }
  }
  return count === 1
}

export function generatePuzzle(difficulty: Difficulty = 1): BalancePuzzle {
  const cfg = CONFIGS[difficulty]
  const shapePool = SHAPES.slice(0, cfg.numShapes)

  for (let attempt = 0; attempt < 600; attempt++) {
    const weights: Record<string, number> = {}
    shapePool.forEach(s => { weights[s.id] = randomInt(1, cfg.maxWeight) })

    // 質問図形をランダムに選ぶ
    const shuffled = [...shapePool].sort(() => Math.random() - 0.5)
    const questionIds = shuffled.slice(0, cfg.numUnknowns).map(s => s.id)
    const ids = shapePool.map(s => s.id)

    const scales: Scale[] = []
    const appearedQs = new Set<string>()

    for (let i = 0; i < cfg.numScales; i++) {
      const left  = Array.from({ length: randomInt(1, cfg.maxPerSide) }, () => ids[randomInt(0, cfg.numShapes - 1)])
      const right = Array.from({ length: randomInt(1, cfg.maxPerSide) }, () => ids[randomInt(0, cfg.numShapes - 1)])

      if ([...left].sort().join() === [...right].sort().join()) continue

      const relation = getRelation(sumItems(left, weights), sumItems(right, weights))
      scales.push({ left, right, relation })
      left.forEach(id  => { if (questionIds.includes(id)) appearedQs.add(id) })
      right.forEach(id => { if (questionIds.includes(id)) appearedQs.add(id) })
    }

    // 全質問図形が少なくとも1つの天秤に登場すること
    if (appearedQs.size < cfg.numUnknowns) continue
    if (scales.length < cfg.numScales - 1) continue

    if (cfg.qualityFilter && isTriviallyEasy(questionIds, scales)) continue

    if (!hasUniqueSolution(questionIds, scales, weights, cfg.maxWeight)) continue

    const answers: Record<string, number> = {}
    questionIds.forEach(id => { answers[id] = weights[id] })

    return { shapes: shapePool, weights, questionIds, scales, answers }
  }

  return fallbackPuzzle()
}

function fallbackPuzzle(): BalancePuzzle {
  // circle=3, square=5, triangle=4 の確実に解けるパズル
  return {
    shapes: SHAPES.slice(0, 3),
    weights: { circle: 3, square: 5, triangle: 4 },
    questionIds: ['triangle'],
    scales: [
      { left: ['circle', 'circle'], right: ['square'], relation: 'left' },
      { left: ['square', 'circle'], right: ['triangle', 'circle', 'circle'], relation: 'right' },
      { left: ['triangle', 'triangle'], right: ['circle', 'square'], relation: 'balanced' },
    ],
    answers: { triangle: 4 },
  }
}
