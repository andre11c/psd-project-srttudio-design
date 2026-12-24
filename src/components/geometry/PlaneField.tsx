import { useEffect, useRef } from 'react'
import { isCoarsePointer, prefersReducedMotion } from '../../lib/device'

export default function PlaneField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || isCoarsePointer()) return
    const layers = [...el.querySelectorAll<HTMLElement>('[data-plane]')]
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      layers.forEach((layer, i) => {
        const depth = (i + 1) * 8
        layer.style.transform = `translate3d(${x * depth}px, ${y * depth * 0.7}px, 0) rotate(${i * 7}deg)`
      })
    }
    const onLeave = () => {
      layers.forEach((layer, i) => {
        layer.style.transform = `rotate(${i * 7}deg)`
      })
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className={`plane-field ${className}`} aria-hidden="true">
      <span data-plane className="plane p-a" />
      <span data-plane className="plane p-b" />
      <span data-plane className="plane p-c" />
      <i className="plane-axis" />
    </div>
  )
}
