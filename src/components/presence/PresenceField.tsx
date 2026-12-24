import { useRef, type PointerEvent } from 'react'
import VisitMeter from '../visits/VisitMeter'
import { PUBLIC_CHANNELS, site } from '../../data/site'
import { isCoarsePointer, prefersReducedMotion } from '../../lib/device'

function PresenceNode({
  channel,
  index,
}: {
  channel: (typeof PUBLIC_CHANNELS)[number]
  index: string
}) {
  const mark = useRef<HTMLSpanElement>(null)

  const onMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion() || isCoarsePointer() || !mark.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    mark.current.style.transform = `rotate(45deg) translate(${(x * 10).toFixed(1)}px, ${(y * 6).toFixed(1)}px)`
  }

  const onLeave = () => {
    if (mark.current) mark.current.style.transform = 'rotate(45deg)'
  }

  return (
    <a
      className="presence-node"
      href={channel.url}
      target="_blank"
      rel="noreferrer"
      data-item
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <span className="presence-rail" aria-hidden="true">
        <span ref={mark} className="presence-mark" />
      </span>
      <span className="presence-copy">
        <span className="mono">
          {index} / {channel.label}
        </span>
        <strong>{site.name}</strong>
        <em className="mono">{channel.handle}</em>
        <span className="presence-extra">
          <span>{channel.presence}</span>
          <span className="mono">Открыть →</span>
        </span>
      </span>
    </a>
  )
}

export default function PresenceField() {
  return (
    <section className="section presence-section" data-chapter>
      <div className="section-index">
        <span>05 / PRESENCE</span>
        <span>TELEGRAM · VC.RU</span>
      </div>
      <h2 className="display presence-title" data-title>
        Площадки проекта.
      </h2>
      <p className="lede presence-dek" data-item>
        Две точки присутствия. VK и YouTube остаются официальными каналами и указаны в журнале
        как площадки, без пустого каталога записей.
      </p>
      <div className="presence-field">
        {PUBLIC_CHANNELS.map((channel, index) => (
          <PresenceNode
            key={channel.id}
            channel={channel}
            index={String(index + 1).padStart(2, '0')}
          />
        ))}
      </div>
      <VisitMeter />
    </section>
  )
}
