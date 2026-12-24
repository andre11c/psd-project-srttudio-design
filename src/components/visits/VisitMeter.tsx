import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  formatVisitTime,
  formatVisits,
  readVisits,
  subscribeVisits,
  type VisitSnapshot,
  type VisitState,
} from '../../lib/visits'

export default function VisitMeter() {
  const { pathname } = useLocation()
  const panelId = useId()
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [state, setState] = useState<VisitState>('loading')
  const [snapshot, setSnapshot] = useState<VisitSnapshot | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 4000)
    readVisits(pathname, controller.signal)
      .then((data) => {
        setSnapshot(data)
        setState('ready')
      })
      .catch(() => {
        setSnapshot(null)
        setState('unavailable')
      })
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [pathname])

  useEffect(() => subscribeVisits((data) => {
    setSnapshot(data)
    setState('ready')
  }), [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const value = state === 'ready' && snapshot ? formatVisits(snapshot.total) : '—'

  return (
    <div ref={root} className={`visit-meter ${open ? 'is-open' : ''} is-${state}`}>
      <button
        ref={button}
        type="button"
        className="visit-meter-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="dialog"
        aria-busy={state === 'loading'}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="mono">Visits</span>
        <strong>{value}</strong>
      </button>
      <div
        id={panelId}
        role="dialog"
        aria-label="Посещения сайта"
        hidden={!open}
        className="visit-meter-panel"
      >
        {state === 'ready' && snapshot ? (
          <dl>
            <div>
              <dt>Всего</dt>
              <dd>{formatVisits(snapshot.total)}</dd>
            </div>
            {snapshot.pathCount !== null ? (
              <div>
                <dt>Эта страница</dt>
                <dd>{formatVisits(snapshot.pathCount)}</dd>
              </div>
            ) : null}
            {snapshot.updatedAt ? (
              <div>
                <dt>Обновлено</dt>
                <dd>{formatVisitTime(snapshot.updatedAt)}</dd>
              </div>
            ) : null}
          </dl>
        ) : (
          <p>Счётчик временно недоступен.</p>
        )}
      </div>
    </div>
  )
}
