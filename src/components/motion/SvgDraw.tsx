import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { prefersReducedMotion } from '../../lib/device'

export default function SvgDraw({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg || prefersReducedMotion()) return
    const paths = svg.querySelectorAll('path, line, circle')
    paths.forEach((node) => {
      const length = 'getTotalLength' in node ? (node as SVGPathElement).getTotalLength() : 320
      node.setAttribute('stroke-dasharray', String(length))
      node.setAttribute('stroke-dashoffset', String(length))
    })
    gsap.to(paths, {
      strokeDashoffset: 0,
      duration: 1.6,
      stagger: 0.08,
      ease: 'power2.inOut',
      delay: 0.2,
    })
  }, [])

  return (
    <svg className={className} ref={ref} viewBox="0 0 200 80" fill="none" aria-hidden="true">
      <line x1="0" y1="40" x2="200" y2="40" stroke="#AEB8C7" strokeWidth="1" />
      <circle cx="100" cy="40" r="18" stroke="rgba(241,242,243,0.45)" />
      <path d="M70 40h60" stroke="#F1F2F3" strokeWidth="1.2" />
    </svg>
  )
}
