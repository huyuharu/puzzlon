import { useNavigate } from 'react-router-dom'
import { BalanceGame } from '../components/balance/BalanceGame'

export default function BalancePuzzlePage() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '14px 20px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '6px 12px',
            background: 'var(--surface2)',
            color: 'var(--text-muted)',
            borderRadius: 'var(--radius-sm)',
            fontSize: 13,
            border: '1px solid var(--border)',
          }}
        >
          ← ホーム
        </button>
        <span style={{ fontSize: 18 }}>⚖️</span>
        <h1 style={{ fontSize: 18, fontWeight: 600, color: 'var(--text)' }}>天秤パズル</h1>
      </div>

      <BalanceGame />
    </div>
  )
}
