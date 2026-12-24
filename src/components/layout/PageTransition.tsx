import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { prefersReducedMotion } from '../../lib/device'

export default function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation()
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 12 },
        { y: 0, duration: 0.5, ease: 'power3.out' },
      )
    }, el)
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
    return () => ctx.revert()
  }, [location.pathname])

  return (
    <div ref={ref} className="page-enter" key={location.pathname}>
      {children}
    </div>
  )
}
