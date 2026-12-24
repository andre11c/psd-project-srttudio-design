import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useRef, useState } from 'react'
import BrandForm from './BrandForm'
import Mark from '../brand/Mark'
import { canUseWebGL, getEffectLevel, isCoarsePointer, prefersReducedMotion } from '../../lib/device'

function SceneLights() {
  return (
    <>
      <hemisphereLight args={['#e4e6ea', '#1a1d22', 0.7]} />
      <directionalLight position={[3.2, 4.8, 4.6]} intensity={1.35} color="#f7f8f9" />
      <directionalLight position={[-3.8, 1.6, 2.6]} intensity={0.42} color="#9aa3ad" />
      <directionalLight position={[1.2, -1.8, 3.2]} intensity={0.22} color="#d7dce2" />
    </>
  )
}

export default function GeometryScene() {
  const pointer = useRef({ x: 0, y: 0 })
  const scroll = useRef(0)
  const drag = useRef({ x: 0, y: 0, active: false })
  const host = useRef<HTMLDivElement>(null)
  const last = useRef({ x: 0, y: 0 })
  const [level] = useState(getEffectLevel)
  const [webgl] = useState(canUseWebGL)
  const [visible, setVisible] = useState(true)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    const el = host.current
    const io =
      el &&
      new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.08 })
    if (el && io) io.observe(el)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      io?.disconnect()
    }
  }, [])

  useEffect(() => {
    const el = host.current
    if (!el) return
    const coarse = isCoarsePointer()
    const reduced = prefersReducedMotion()

    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2
      if (drag.current.active) {
        drag.current.x += (event.clientX - last.current.x) * 0.0035
        drag.current.y += (event.clientY - last.current.y) * 0.0035
        drag.current.x = Math.max(-0.7, Math.min(0.7, drag.current.x))
        drag.current.y = Math.max(-0.45, Math.min(0.45, drag.current.y))
        last.current.x = event.clientX
        last.current.y = event.clientY
      }
    }
    const onDown = (event: PointerEvent) => {
      if (coarse || reduced) return
      drag.current.active = true
      last.current.x = event.clientX
      last.current.y = event.clientY
      el.setPointerCapture(event.pointerId)
    }
    const onUp = () => {
      drag.current.active = false
    }
    const onScroll = () => {
      scroll.current = Math.min(window.scrollY / window.innerHeight, 1)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  if (level === 'off' || !webgl) {
    return (
      <div className="hero-scene hero-fallback" ref={host}>
        <Mark size="70%" tone="line" title="Геометрия Project Studio Design" />
      </div>
    )
  }

  return (
    <div className="hero-scene" ref={host} data-cursor="hot">
      <Canvas
        dpr={level === 'lite' ? [1, 1.2] : [1, 1.5]}
        camera={{ position: [1.35, 1.05, 4.9], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={visible && inView ? 'always' : 'demand'}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
        }}
      >
        <Suspense fallback={null}>
          <SceneLights />
          <BrandForm lite={level === 'lite'} pointer={pointer} scroll={scroll} drag={drag} />
        </Suspense>
      </Canvas>
    </div>
  )
}
