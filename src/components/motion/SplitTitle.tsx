import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { prefersReducedMotion } from '../../lib/device'

type Props = {
  lines: string[]
  as?: 'h1' | 'h2'
  className?: string
  ghostLast?: boolean
  split?: 'lines' | 'chars'
}

export default function SplitTitle({
  lines,
  as: Tag = 'h1',
  className,
  ghostLast,
  split = 'lines',
}: Props) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return
    const targets = root.querySelectorAll(split === 'chars' ? '.char' : '.line > span')
    gsap.fromTo(
      targets,
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: split === 'chars' ? 0.9 : 1.15,
        stagger: split === 'chars' ? 0.028 : 0.12,
        ease: 'power4.out',
        delay: 0.1,
      },
    )
  }, [lines, split])

  const spoken = lines.join(' ')

  return (
    <Tag ref={ref} className={`split-title ${className ?? ''}`} aria-label={split === 'chars' ? spoken : undefined}>
      {lines.map((line, index) => {
        const ghost = ghostLast && index === lines.length - 1
        if (split === 'chars') {
          return (
            <span className="line" key={line} aria-hidden="true">
              {line.split('').map((char, charIndex) => (
                <span className={`char-mask${ghost ? ' ghost' : ''}`} key={`${char}-${charIndex}`}>
                  <span className="char">{char}</span>
                </span>
              ))}
            </span>
          )
        }
        return (
          <span className="line" key={line}>
            <span className={ghost ? 'ghost' : undefined}>{line}</span>
          </span>
        )
      })}
    </Tag>
  )
}
