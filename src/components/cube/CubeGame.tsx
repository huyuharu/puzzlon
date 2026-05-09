import { useState, useEffect, useRef } from 'react'
import type { CubePuzzle, Difficulty } from '../../types/puzzle'
import { generateCubePuzzle } from '../../utils/cubeGenerator'
import { IsometricView } from './IsometricView'

const DIFFICULTY_LABELS: Record<Difficulty, string> = { 1: '初級', 2: '中級', 3: '上級' }

export function CubeGame() {
  const [puzzle, setPuzzle]   = useState<CubePuzzle>(() => generateCubePuzzle(1))
  const [difficulty, setDiff] = useState<Difficulty>(1)
  const [answer, setAnswer]   = useState('')
  const [result, setResult]   = useState<'correct' | 'wrong' | null>(null)
  const [score, setScore]     = useState({ correct: 0, total: 0 })
  const [streak, setStreak]   = useState(0)
  const inputRef              = useRef<HTMLInputElement>(null)

  useEffect(() => { next(difficulty) }, [difficulty]) // eslint-disable-line

  function next(diff: Difficulty = difficulty) {
    setPuzzle(generateCubePuzzle(diff))
    setAnswer('')
    setResult(null)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  function handleSubmit() {
    if (result !== null || answer.trim() === '') return
    const n = parseInt(answer, 10)
    const correct = n === puzzle.answer
    setResult(correct ? 'correct' : 'wrong')
    setScore(s => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }))
    setStreak(s => correct ? s + 1 : 0)
  }

  const borderColor = result === 'correct' ? 'var(--teal)' : result === 'wrong' ? 'var(--red)' : 'var(--border)'

  return (
    <div style={{ maxWidth: 520, margin: '0 auto', padding: '24px 16px' }}>

      {/* 難易度 + スコア */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {([1, 2, 3] as Difficulty[]).map(d => (
            <button key={d} onClick={() => setDiff(d)} style={{
              padding: '6px 12px', borderRadius: 'var(--radius-sm)', fontSize: 13, fontWeight: 600,
              background: difficulty === d ? 'var(--teal)' : 'var(--surface2)',
              color: difficulty === d ? '#fff' : 'var(--text-muted)',
              border: `1px solid ${difficulty === d ? 'var(--teal)' : 'var(--border)'}`,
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

      {/* アイソメトリック表示 */}
      <div style={{
        background: 'var(--surface)', borderRadius: 'var(--radius)',
        border: '1px solid var(--border)', padding: '16px', marginBottom: 16,
      }}>
        <IsometricView puzzle={puzzle} />
      </div>

      {/* ヒント */}
      <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-dim)', marginBottom: 12 }}>
        ※ 奥のキューブも含めて数えよう（積み上げ式）
      </p>

      {/* 問題文 */}
      <p style={{ textAlign: 'center', fontSize: 16, color: 'var(--text-muted)', marginBottom: 14 }}>
        🧊 キューブは合計いくつありますか？
      </p>

      {/* 入力 */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
        <input
          ref={inputRef}
          type="number" min={1} max={80}
          value={answer}
          onChange={e => setAnswer(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          disabled={result !== null}
          placeholder="個数を入力"
          style={{
            width: 130, padding: '10px 14px',
            background: 'var(--surface2)',
            border: `1px solid ${result !== null ? borderColor : 'var(--border)'}`,
            borderRadius: 'var(--radius-sm)', color: 'var(--text)',
            fontSize: 18, textAlign: 'center',
          }}
        />
        <button onClick={handleSubmit} disabled={result !== null || answer.trim() === ''} style={{
          padding: '10px 24px', background: 'var(--teal)', color: '#fff',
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
          <p style={{ fontSize: 20, fontWeight: 700,
            color: result === 'correct' ? 'var(--teal)' : 'var(--red)',
            marginBottom: result === 'wrong' ? 6 : 0 }}>
            {result === 'correct' ? '✓ 正解！' : '✗ 不正解...'}
          </p>
          {result === 'wrong' && (
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              正解は <strong style={{ color: 'var(--text)' }}>{puzzle.answer}個</strong> でした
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
