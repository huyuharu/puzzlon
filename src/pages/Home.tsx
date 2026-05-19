import { useNavigate } from 'react-router-dom'
import type { PuzzleDefinition } from '../types/puzzle'

const PUZZLES: PuzzleDefinition[] = [
  {
    id: 'balance',
    title: '天秤パズル',
    description: '複数の天秤から「？」の重さを推理しよう。論理力を鍛える定番パズル。',
    emoji: '⚖️', accentColor: '#7C6FF7', path: '/balance', available: true,
  },
  {
    id: 'cube',
    title: '立体キューブ',
    description: '積み上げられたキューブは全部で何個？空間認識力を鍛えよう。',
    emoji: '🧊', accentColor: '#4ECBA8', path: '/cube', available: true,
  },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 16px' }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{ fontSize: 44, marginBottom: 10 }}>🎮</div>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.5px', marginBottom: 6 }}>
          パズロン
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>論理と空間認識を鍛える知育パズル</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 16, width: '100%', maxWidth: 600,
      }}>
        {PUZZLES.map(puzzle => (
          <PuzzleCard key={puzzle.id} puzzle={puzzle} onClick={() => puzzle.available && navigate(puzzle.path)} />
        ))}
      </div>

      <div style={{ marginTop: 48, width: '100%', maxWidth: 600, color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.8 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>パズロンについて</h2>
        <p>
          パズロンは、ブラウザで無料でプレイできる知育パズルゲームです。
          スマホ・タブレット・PCすべてに対応しており、登録不要でそのまま遊べます。
        </p>
        <p style={{ marginTop: 8 }}>
          「天秤パズル」では論理的思考力を、「立体キューブ」では空間認識力を鍛えられます。
          初級・中級・上級とレベルが選べるので、子供から大人まで楽しめる脳トレパズルです。
        </p>
      </div>
    </div>
  )
}

function PuzzleCard({ puzzle, onClick }: { puzzle: PuzzleDefinition; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      style={{
        background: 'var(--surface)',
        border: `1px solid var(--border)`,
        borderLeft: `4px solid ${puzzle.available ? puzzle.accentColor : 'var(--text-dim)'}`,
        borderRadius: 'var(--radius)', padding: '24px 20px',
        cursor: puzzle.available ? 'pointer' : 'default',
        transition: 'transform 0.15s, box-shadow 0.15s',
        opacity: puzzle.available ? 1 : 0.6,
      }}
      onMouseEnter={e => {
        if (!puzzle.available) return
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'translateY(-3px)'
        el.style.boxShadow = '0 8px 24px rgba(0,0,0,0.3)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = 'none'
      }}
    >
      <div style={{ fontSize: 36, marginBottom: 10 }}>{puzzle.emoji}</div>
      <h2 style={{ fontSize: 19, fontWeight: 600, marginBottom: 6, color: 'var(--text)' }}>{puzzle.title}</h2>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 18 }}>{puzzle.description}</p>
      {puzzle.available ? (
        <div style={{
          background: puzzle.accentColor, color: '#fff',
          padding: '9px 0', borderRadius: 'var(--radius-sm)',
          fontSize: 14, fontWeight: 600, textAlign: 'center',
        }}>
          プレイする →
        </div>
      ) : (
        <div style={{
          background: 'var(--surface3)', color: 'var(--text-dim)',
          padding: '9px 0', borderRadius: 'var(--radius-sm)',
          fontSize: 14, textAlign: 'center',
        }}>
          近日公開
        </div>
      )}
    </div>
  )
}
