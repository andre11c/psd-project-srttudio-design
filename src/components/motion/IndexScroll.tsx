import { useEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { getEffectLevel, prefersReducedMotion } from '../../lib/device'
import { ensureScrollTrigger } from '../../lib/scrollSync'

export function useIndexScroll(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const space = root.current
    if (!space || prefersReducedMotion()) return

    const ScrollTrigger = ensureScrollTrigger()
    const lite = getEffectLevel() !== 'full'
    const blurFrom = lite ? 'blur(0px)' : 'blur(7px)'

    const ctx = gsap.context(() => {
      const hero = space.querySelector('.hero')
      const copy = space.querySelector('.hero-copy')
      const scene = space.querySelector('.hero-stage')
      const meta = space.querySelector('.hero-meta')
      const labels = space.querySelectorAll('.hero .corner-label')
      const grid = space.querySelector('.hero .coord-grid')
      const scaffold = space.querySelector('.hero-scaffold')
      const axes = space.querySelector('.hero-axes')

      if (hero && copy && scene) {
        const leave = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: lite ? true : 0.3,
            onUpdate: (self) => {
              if (axes instanceof HTMLElement) {
                axes.style.pointerEvents = self.progress > 0.42 ? 'none' : 'auto'
              }
            },
          },
        })
        leave.fromTo(
          copy,
          { y: 0, opacity: 1, filter: 'blur(0px)' },
          { y: lite ? 18 : 36, opacity: 0.14, filter: lite ? 'blur(0px)' : 'blur(5px)' },
          0,
        )
        leave.fromTo(
          scene,
          { scale: 1, xPercent: 0, yPercent: 0, opacity: 1 },
          {
            scale: lite ? 0.92 : 0.76,
            xPercent: lite ? 2 : 6,
            yPercent: lite ? -5 : -10,
            opacity: 0.32,
          },
          0,
        )
        if (meta) leave.to(meta, { opacity: 0, y: 10 }, 0)
        if (labels.length) leave.to(labels, { opacity: 0 }, 0)
        if (grid) leave.to(grid, { opacity: 0.12 }, 0)
        if (scaffold) leave.to(scaffold, { opacity: 0 }, 0)
      }

      space.querySelectorAll<HTMLElement>('[data-chapter]').forEach((chapter) => {
        const title = chapter.querySelector('[data-title]')
        if (title) {
          gsap.fromTo(
            title,
            { y: lite ? 18 : 32, opacity: 0.12, filter: blurFrom },
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              ease: 'none',
              scrollTrigger: {
                trigger: chapter,
                start: 'top 88%',
                end: 'top 48%',
                scrub: lite ? true : 0.38,
              },
            },
          )
        }

        const items = chapter.querySelectorAll('[data-item]')
        if (items.length) {
          gsap.fromTo(
            items,
            { y: lite ? 14 : 22, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              ease: 'none',
              stagger: lite ? 0.04 : 0.07,
              scrollTrigger: {
                trigger: chapter,
                start: 'top 82%',
                end: 'top 40%',
                scrub: lite ? true : 0.42,
              },
            },
          )
        }
      })

      const marks = space.querySelectorAll('.tool-mark')
      if (marks.length && !lite) {
        gsap.fromTo(
          marks,
          { scale: 0.88, filter: 'blur(5px)', opacity: 0.35 },
          {
            scale: 1,
            filter: 'blur(0px)',
            opacity: 1,
            ease: 'none',
            stagger: 0.06,
            scrollTrigger: {
              trigger: space.querySelector('.tools-section'),
              start: 'top 80%',
              end: 'top 42%',
              scrub: 0.4,
            },
          },
        )
      }

      const closeMark = space.querySelector('.close-mark')
      if (closeMark) {
        gsap.fromTo(
          closeMark,
          { yPercent: 10, scale: 0.9, opacity: 0.06 },
          {
            yPercent: -8,
            scale: 1.04,
            opacity: 0.16,
            ease: 'none',
            scrollTrigger: {
              trigger: space.querySelector('.close-block'),
              start: 'top 90%',
              end: 'bottom top',
              scrub: lite ? true : 0.4,
            },
          },
        )
      }
    }, space)

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 700)

    return () => {
      window.clearTimeout(refresh)
      ctx.revert()
    }
  }, [root])
}
