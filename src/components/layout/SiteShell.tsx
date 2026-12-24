import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import CustomCursor from '../cursor/CustomCursor'
import Navigation from './Navigation'
import Footer from './Footer'
import PageTransition from './PageTransition'
import SectionRail from './SectionRail'
import DocumentMeta from '../seo/DocumentMeta'
import VisitTracker from '../visits/VisitTracker'
import { matchRoute } from '../../lib/routes'
import { prefersReducedMotion } from '../../lib/device'
import { ensureScrollTrigger } from '../../lib/scrollSync'

export default function SiteShell() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const current = matchRoute(location.pathname)

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('is-nav-open', open)
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ScrollTrigger = ensureScrollTrigger()
    const lenis = new Lenis({ autoRaf: true, duration: 1.1, touchMultiplier: 1.05 })
    const unsub = lenis.on('scroll', ScrollTrigger.update)
    return () => {
      unsub()
      lenis.destroy()
    }
  }, [])

  return (
    <div className="page-shell">
      <DocumentMeta />
      <VisitTracker />
      <a
        className="skip-link"
        href="#content"
        onClick={(event) => {
          event.preventDefault()
          const main = document.getElementById('content')
          main?.focus()
        }}
      >
        К содержанию
      </a>
      <div className="noise" aria-hidden="true" />
      <CustomCursor />
      <Navigation open={open} current={current} onToggle={() => setOpen((v) => !v)} onClose={() => setOpen(false)} />
      <SectionRail current={current} />
      <main id="content" tabIndex={-1}>
        <Suspense fallback={<div className="route-fallback" role="status" aria-label="Загрузка" />}>
          <PageTransition>
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
