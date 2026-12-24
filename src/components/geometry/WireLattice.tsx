import { useEffect, useMemo, useRef } from 'react'
import { isCoarsePointer, prefersReducedMotion } from '../../lib/device'

type Node = { x: number; y: number }

const NODES: Node[] = [
  { x: 40, y: 36 },
  { x: 120, y: 28 },
  { x: 210, y: 48 },
  { x: 300, y: 22 },
  { x: 72, y: 110 },
  { x: 168, y: 96 },
  { x: 248, y: 118 },
  { x: 52, y: 188 },
  { x: 140, y: 176 },
  { x: 232, y: 198 },
  { x: 310, y: 160 },
]

const LINKS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [1, 5],
  [2, 6],
  [4, 5],
  [5, 6],
  [4, 7],
  [5, 8],
  [6, 9],
  [6, 10],
  [7, 8],
  [8, 9],
  [9, 10],
  [3, 10],
]

export default function WireLattice({ className = '' }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null)
  const mouse = useRef({ x: 160, y: 110 })

  const pairs = useMemo(
    () => LINKS.map(([a, b]) => ({ a: NODES[a], b: NODES[b], i: a, j: b })),
    [],
  )

  useEffect(() => {
    const svg = root.current
    if (!svg || prefersReducedMotion() || isCoarsePointer()) return
    const dots = [...svg.querySelectorAll<SVGCircleElement>('[data-node]')]
    const lines = [...svg.querySelectorAll<SVGLineElement>('[data-link]')]
    let raf = 0

    const onMove = (event: PointerEvent) => {
      const rect = svg.getBoundingClientRect()
      mouse.current.x = ((event.clientX - rect.left) / rect.width) * 340
      mouse.current.y = ((event.clientY - rect.top) / rect.height) * 220
    }

    const tick = () => {
      const { x, y } = mouse.current
      dots.forEach((dot, index) => {
        const n = NODES[index]
        const d = Math.hypot(n.x - x, n.y - y)
        const near = Math.max(0, 1 - d / 90)
        dot.setAttribute('r', String(2.2 + near * 3.4))
        dot.setAttribute('opacity', String(0.35 + near * 0.65))
      })
      lines.forEach((line, index) => {
        const { a, b } = pairs[index]
        const d = Math.min(Math.hypot(a.x - x, a.y - y), Math.hypot(b.x - x, b.y - y))
        const near = Math.max(0, 1 - d / 110)
        line.setAttribute('opacity', String(0.18 + near * 0.7))
      })
      raf = requestAnimationFrame(tick)
    }

    svg.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(tick)
    return () => {
      svg.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [pairs])

  return (
    <svg
      ref={root}
      className={`wire-lattice ${className}`}
      viewBox="0 0 340 220"
      aria-hidden="true"
    >
      {pairs.map((link, index) => (
        <line
          key={index}
          data-link
          x1={link.a.x}
          y1={link.a.y}
          x2={link.b.x}
          y2={link.b.y}
          stroke="#AEB8C7"
          strokeWidth="1"
          opacity="0.28"
        />
      ))}
      {NODES.map((node, index) => (
        <circle key={index} data-node cx={node.x} cy={node.y} r="2.4" fill="#F1F2F3" opacity="0.45" />
      ))}
    </svg>
  )
}
