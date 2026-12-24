import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { prefersReducedMotion } from '../../lib/device'

export default function HeroScaffold() {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg || prefersReducedMotion()) return
    const items = svg.querySelectorAll('line, polyline, circle')
    gsap.fromTo(
      items,
      { strokeDashoffset: 180 },
      { strokeDashoffset: 0, duration: 1.6, stagger: 0.04, ease: 'power2.out', delay: 0.35 },
    )
  }, [])

  return (
    <svg ref={ref} className="hero-scaffold" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <polyline
        points="180,120 180,760 1260,760"
        fill="none"
        stroke="rgba(174,184,199,0.28)"
        strokeWidth="1"
        strokeDasharray="180"
      />
      <line x1="180" y1="220" x2="420" y2="220" stroke="rgba(241,242,243,0.22)" strokeDasharray="180" />
      <line x1="1188" y1="132" x2="1368" y2="348" stroke="rgba(174,184,199,0.18)" strokeDasharray="180" />
      <circle cx="180" cy="220" r="3.5" fill="#AEB8C7" />
      <circle cx="1260" cy="760" r="3.5" fill="#F1F2F3" />
      <circle cx="1368" cy="348" r="3" fill="#AEB8C7" />
    </svg>
  )
}
