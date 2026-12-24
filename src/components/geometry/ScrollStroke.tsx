import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { prefersReducedMotion } from '../../lib/device'

export default function ScrollStroke({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const path = svg.querySelector('path')
    if (!path) return
    const length = path.getTotalLength()
    path.style.strokeDasharray = String(length)
    path.style.strokeDashoffset = String(length)
    if (prefersReducedMotion()) {
      path.style.strokeDashoffset = '0'
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        gsap.to(path, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' })
        observer.disconnect()
      },
      { threshold: 0.35 },
    )
    observer.observe(svg)
    return () => observer.disconnect()
  }, [])

  return (
    <svg ref={ref} className={`scroll-stroke ${className}`} viewBox="0 0 640 80" fill="none" aria-hidden="true">
      <path d="M8 48H120L168 16H280L328 62H430L486 22H632" stroke="#AEB8C7" strokeWidth="1.2" />
      <circle cx="168" cy="16" r="3" fill="#F1F2F3" />
      <circle cx="328" cy="62" r="3" fill="#AEB8C7" />
      <circle cx="486" cy="22" r="3" fill="#F1F2F3" />
    </svg>
  )
}
