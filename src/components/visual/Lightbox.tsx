import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import VisualPlate from './VisualPlate'
import { KIND_LABEL, VISUAL_WORKS, type VisualWork } from '../../data/visual'

type Props = {
  work: VisualWork
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

function focusables(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')]
}

export default function Lightbox({ work, onClose, onPrev, onNext }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const previous = useRef<HTMLElement | null>(null)

  useEffect(() => {
    previous.current = document.activeElement as HTMLElement | null
    const root = rootRef.current
    const items = root ? focusables(root) : []
    items[0]?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
      if (event.key === 'f' || event.key === 'F') {
        if (!document.fullscreenElement) {
          root?.requestFullscreen().catch(() => undefined)
        } else {
          document.exitFullscreen().catch(() => undefined)
        }
      }
      if (event.key === 'Tab' && root) {
        const list = focusables(root)
        if (!list.length) return
        const first = list[0]
        const last = list[list.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previous.current?.focus()
    }
  }, [onClose, onPrev, onNext])

  const index = VISUAL_WORKS.findIndex((item) => item.slug === work.slug) + 1

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      rootRef.current?.requestFullscreen().catch(() => undefined)
    } else {
      document.exitFullscreen().catch(() => undefined)
    }
  }

  return createPortal(
    <div
      ref={rootRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <button type="button" className="lightbox-scrim" onClick={onClose} aria-label="Закрыть просмотр" />
      <div className="lightbox-stage">
        <VisualPlate variant={work.variant} />
      </div>
      <div className="lightbox-bar">
        <div>
          <span className="mono">
            {work.code} · {KIND_LABEL[work.kind]} · {index} / {VISUAL_WORKS.length}
          </span>
          <h2 id="lightbox-title">{work.title}</h2>
          <p>{work.caption}</p>
        </div>
        <div className="lightbox-actions">
          <button type="button" onClick={onPrev}>
            ← Prev
          </button>
          <button type="button" onClick={toggleFullscreen}>
            Fullscreen
          </button>
          <button type="button" onClick={onNext}>
            Next →
          </button>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
