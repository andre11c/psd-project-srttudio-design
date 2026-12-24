import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { isCoarsePointer, prefersReducedMotion } from '../../lib/device'

export default function CoordinateGrid({
  className = 'coord-grid',
  reactive = false,
  quiet = false,
}: {
  className?: string
  reactive?: boolean
  quiet?: boolean
}) {
  const ref = useRef<SVGSVGElement>(null)
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg || prefersReducedMotion()) return
    const lines = svg.querySelectorAll('line, circle, path')
    gsap.fromTo(
      lines,
      { strokeDashoffset: 240 },
      { strokeDashoffset: 0, duration: 1.8, stagger: 0.012, ease: 'power2.out', delay: 0.15 },
    )
  }, [])

  useEffect(() => {
    const el = wrap.current
    if (!el || !reactive || prefersReducedMotion() || isCoarsePointer()) return
    const onMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5
      const ny = event.clientY / window.innerHeight - 0.5
      el.style.transform = `perspective(1400px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg) scale(1.06)`
    }
    const onLeave = () => {
      el.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg) scale(1.06)'
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [reactive])

  const colCount = quiet ? 9 : 13
  const rowCount = quiet ? 7 : 9
  const cols = Array.from({ length: colCount }, (_, i) => i)
  const rows = Array.from({ length: rowCount }, (_, i) => i)
  const line = quiet ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.12)'

  return (
    <div className={className} ref={wrap} aria-hidden="true">
      <svg ref={ref} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {cols.map((i) => (
          <line
            key={`c${i}`}
            x1={(i * 1440) / (colCount - 1)}
            y1="0"
            x2={(i * 1440) / (colCount - 1)}
            y2="900"
            stroke={line}
            strokeWidth="1"
            strokeDasharray="240"
            strokeDashoffset="0"
          />
        ))}
        {rows.map((i) => (
          <line
            key={`r${i}`}
            x1="0"
            y1={(i * 900) / (rowCount - 1)}
            x2="1440"
            y2={(i * 900) / (rowCount - 1)}
            stroke={line}
            strokeWidth="1"
            strokeDasharray="240"
            strokeDashoffset="0"
          />
        ))}
        {!quiet && (
          <>
            <circle cx="720" cy="450" r="220" fill="none" stroke="rgba(174,184,199,0.28)" strokeDasharray="240" />
            <circle cx="720" cy="450" r="340" fill="none" stroke="rgba(174,184,199,0.16)" strokeDasharray="240" />
          </>
        )}
        <path
          d="M40 40h24M40 40v24M1400 40h-24M1400 40v24M40 860h24M40 860v-24M1400 860h-24M1400 860v-24"
          fill="none"
          stroke="#AEB8C7"
          strokeWidth="1.2"
          strokeDasharray="240"
        />
      </svg>
    </div>
  )
}
