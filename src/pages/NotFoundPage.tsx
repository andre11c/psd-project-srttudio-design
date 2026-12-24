import { Link } from 'react-router-dom'
import Mark from '../components/brand/Mark'

export default function NotFoundPage() {
  return (
    <section className="section" style={{ minHeight: '70svh', paddingTop: 140 }}>
      <span className="mono">PSD / 404</span>
      <h1 className="display" style={{ fontSize: 'clamp(56px, 10vw, 120px)', margin: '18px 0 24px' }}>
        Out of
        <br />
        grid.
      </h1>
      <p style={{ color: 'var(--muted)', maxWidth: '40ch', marginBottom: 28 }}>
        Эта координата не существует в текущей системе. Вернитесь к индексу или откройте архив
        проектов.
      </p>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <Link className="mono" to="/">
          ГЛАВНАЯ →
        </Link>
        <Link className="mono" to="/projects">
          ПРОЕКТЫ →
        </Link>
        <Mark size={36} />
      </div>
    </section>
  )
}
