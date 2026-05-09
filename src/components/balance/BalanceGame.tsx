import { useState, useEffect, useRef } from 'react'
import type { BalancePuzzle, Difficulty } from '../../types/puzzle'
import { generatePuzzle, SHAPES } from '../../utils/balanceGenerator'
import { BalanceScale } from './BalanceScale'

const DIFFICULTY_LABELS: Record<Difficulty, string> = { 1: '初級', 2: '中級', 3: '上級' }

export function BalanceGame() {
  const [puzzle, setPuzzle]     = useState<BalancePuzzle>(() => generatePuzzle(1))
  const [difficulty, setDiff]   = useState<Difficulty>(1)
  const [userAnswers, setUA]    = useState<Record<string, string>>({})
  const [result, setResult]     = useState<'correct' | 'wrong' | null>(null)
  const [score, setScore]       = useState({ correct: 0, total: 0 })
  const [streak, setStreak]     = useState(0)
  const firstInputRef           = useRef<HTMLInputElement>(null)

  useEffect(() => { next(difficulty) }, [difficulty]) // eslint-disable-line

  function next(diff: Difficulty = difficulty) {
    const p = generatePuzzle(diff)
    setPuzzle(p)
    setUA({})
    setResult(null)
    setTimeout(() => firstInputRef.current?.focus(), 50)
  }

  function handleSubmit() {
    if (result !== null) return
    const allFilled = puzzle.questionIds.every(id => userAnswers[id]?.trim() !== '')
    if (!allFilled) return

    const correct = puzzle.questionIds.every(id => parseInt(userAnswers[id], 10) === puzzle.answers[id])
    setResult(correct ? 'correct' : 'wrong')
    setScore(s => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }))
    setStreak(s => correct ? s + 1 : 0)
  }

  const allFilled = puzzle.questionIds.every(id => userAnswers[id]?.trim() !== '')
  const borderColor = result === 'correct' ? 'var(--teal)' : result === 'wrong' ? 'var(--red)' : 'var(--border)'

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 16px' }}>

      {/* 難易度 + スコア */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {([1, 2, 3] as Difficulty[]).map(d => (
            <button key={d} onClick={() => setDiff(d)} style={{
              padding: '6px 12px', borderRadius: 'var(--radius-sm)', fontSize: 13, fontWeight: 600,
              background: difficulty === d ? 'var(--accent)' : 'var(--surface2)',
              color: difficulty === d ? '#fff' : 'var(--text-muted)',
              border: `1px solid ${difficulty === d ? 'var(--accent)' : 'var(--border)'}`,
            }}>
              {DIFFICULTY_LABELS[d]}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {streak >= 3 && <span style={{ fontSize: 13, color: 'var(--gold)' }}>🔥 {streak}連続</span>}
          <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{score.correct}/{score.total}問正解</span>
        </div>
      </div>

      {/* 天秤群 */}
      <div style={{
        display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8,
        background: 'var(--surface)', borderRadius: 'var(--radius)',
        border: '1px solid var(--border)', padding: '20px 8px', marginBottom: 16,
      }}>
        {puzzle.scales.map((scale, i) => (
          <BalanceScale key={i} scale={scale} shapes={puzzle.shapes} questionIds={puzzle.questionIds} index={i} />
        ))}
      </div>

      {/* 凡例 */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {puzzle.shapes.map(shape => {
          const isQ = puzzle.questionIds.includes(shape.id)
          return (
            <div key={shape.id} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'var(--surface2)',
              border: `1px solid ${isQ ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 'var(--radius-sm)', padding: '6px 12px',
            }}>
              <span style={{ fontSize: 16, color: isQ ? '#7070AA' : shape.color }}>{shape.symbol}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: isQ ? 'var(--accent-light)' : 'var(--text)' }}>
                {isQ ? '？g' : `${puzzle.weights[shape.id]}g`}
              </span>
            </div>
          )
        })}
      </div>

      {/* 問題文 */}
      <p style={{ textAlign: 'center', fontSize: 15, color: 'var(--text-muted)', marginBottom: 14 }}>
        {puzzle.questionIds.map((id, i) => {
          const shape = SHAPES.find(s => s.id === id)
          return (
            <span key={id}>
              {i > 0 && <span> と </span>}
              <span style={{ color: shape?.color, fontSize: 18 }}>{shape?.symbol}</span>
            </span>
          )
        })}
        {' '}の重さは何gですか？
      </p>

      {/* 入力エリア（上級は2つ） */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        {puzzle.questionIds.map((id, i) => {
          const shape = SHAPES.find(s => s.id === id)
          return (
            <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {puzzle.questionIds.length > 1 && (
                <span style={{ fontSize: 18, color: shape?.color, width: 24, textAlign: 'center' }}>{shape?.symbol}</span>
              )}
              <input
                ref={i === 0 ? firstInputRef : undefined}
                type="number" min={1} max={15}
                value={userAnswers[id] ?? ''}
                onChange={e => setUA(prev => ({ ...prev, [id]: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                disabled={result !== null}
                placeholder="重さ"
                style={{
                  width: 110, padding: '10px 14px',
                  background: 'var(--surface2)',
                  border: `1px solid ${result !== null ? borderColor : 'var(--border)'}`,
                  borderRadius: 'var(--radius-sm)', color: 'var(--text)',
                  fontSize: 18, textAlign: 'center',
                }}
              />
              <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>g</span>
            </div>
          )
        })}

        <button onClick={handleSubmit} disabled={result !== null || !allFilled} style={{
          marginTop: 4, padding: '10px 28px',
          background: 'var(--accent)', color: '#fff',
          borderRadius: 'var(--radius-sm)', fontSize: 15, fontWeight: 600,
        }}>
          確認
        </button>
      </div>

      {/* 結果 */}
      {result !== null && (
        <div style={{
          textAlign: 'center', padding: '14px', borderRadius: 'var(--radius)',
          background: result === 'correct' ? 'rgba(78,203,168,0.12)' : 'rgba(255,107,107,0.12)',
          border: `1px solid ${result === 'correct' ? 'var(--teal)' : 'var(--red)'}`,
          marginBottom: 14,
        }}>
          <p style={{ fontSize: 20, fontWeight: 700, color: result === 'correct' ? 'var(--teal)' : 'var(--red)',
            marginBottom: result === 'wrong' ? 6 : 0 }}>
            {result === 'correct' ? '✓ 正解！' : '✗ 不正解...'}
          </p>
          {result === 'wrong' && (
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              正解：{puzzle.questionIds.map(id => {
                const shape = SHAPES.find(s => s.id === id)
                return (
                  <span key={id} style={{ marginRight: 8 }}>
                    <span style={{ color: shape?.color }}>{shape?.symbol}</span>
                    <strong style={{ color: 'var(--text)' }}> = {puzzle.answers[id]}g</strong>
                  </span>
                )
              })}
            </p>
          )}
        </div>
      )}

      {result !== null && (
        <div style={{ textAlign: 'center' }}>
          <button onClick={() => next()} style={{
            padding: '10px 28px', background: 'var(--surface2)',
            color: 'var(--text)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)', fontSize: 15, fontWeight: 600,
          }}>
            次の問題 →
          </button>
        </div>
      )}
    </div>
  )
}
