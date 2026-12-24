import { useEffect, useRef } from 'react'
import { isCoarsePointer, prefersReducedMotion } from '../../lib/device'

export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isCoarsePointer() || prefersReducedMotion()) return
    document.body.classList.add('has-cursor')
    const ringEl = ring.current
    const dotEl = dot.current
    if (!ringEl || !dotEl) return

    let x = 0
    let y = 0
    let rx = 0
    let ry = 0
    let raf = 0
    let hot = false

    const onMove = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      ringEl.classList.add('is-on')
      dotEl.classList.add('is-on')
      const target = event.target as HTMLElement | null
      const nextHot = Boolean(target?.closest('a, button, [data-cursor="hot"]'))
      if (nextHot !== hot) {
        hot = nextHot
        ringEl.classList.toggle('is-hot', hot)
      }
    }

    const onLeave = () => {
      ringEl.classList.remove('is-on')
      dotEl.classList.remove('is-on')
    }

    const tick = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      ringEl.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      dotEl.style.transform = `translate3d(${x}px, ${y}px, 0)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor" />
      <div ref={dot} className="cursor-dot" />
    </>
  )
}
