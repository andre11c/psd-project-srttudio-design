import { useState } from 'react'
import { TIMELINE } from '../../data/about'

export default function Timeline() {
  const [open, setOpen] = useState(TIMELINE[1]?.id ?? TIMELINE[0].id)

  return (
    <ol className="timeline" aria-label="Хронология Project Studio Design">
      {TIMELINE.map((event) => {
        const active = open === event.id
        return (
          <li key={event.id} className={active ? 'is-on' : ''} data-status={event.status}>
            <button
              type="button"
              aria-expanded={active}
              onClick={() => setOpen(event.id)}
            >
              <span className="mono">{event.index}</span>
              <strong>{event.title}</strong>
              <em>{event.date || (event.status === 'open' ? 'Открыто' : 'Без фиксированной даты')}</em>
            </button>
            {active ? <p>{event.text}</p> : null}
          </li>
        )
      })}
    </ol>
  )
}
