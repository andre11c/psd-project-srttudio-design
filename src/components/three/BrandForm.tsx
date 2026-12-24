import { useMemo, useRef, type MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createMarkSolid } from './brandGeometry'

type DragState = { x: number; y: number; active: boolean }

type Props = {
  lite?: boolean
  pointer: MutableRefObject<{ x: number; y: number }>
  scroll: MutableRefObject<number>
  drag: MutableRefObject<DragState>
}

const REST_X = 0.28
const REST_Y = 0.4
const REST_Z = 0.02

function AxisTriad() {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([0, 0, 0, 0.62, 0, 0, 0, 0, 0, 0, 0.62, 0, 0, 0, 0, 0, 0, 0.62], 3),
    )
    return g
  }, [])
  return (
    <lineSegments geometry={geometry} position={[-1.12, -1.12, 0.04]}>
      <lineBasicMaterial color="#8d949c" transparent opacity={0.55} />
    </lineSegments>
  )
}

function ConstructionRig({ lite }: { lite: boolean }) {
  const frame = useMemo(() => new THREE.BoxGeometry(2.35, 2.35, 0.001), [])
  const circle = useMemo(() => new THREE.RingGeometry(1.28, 1.292, lite ? 48 : 72), [lite])

  return (
    <group position={[0.02, -0.04, -0.95]} renderOrder={-1}>
      <lineSegments>
        <edgesGeometry args={[frame]} />
        <lineBasicMaterial color="#6a717a" transparent opacity={0.22} />
      </lineSegments>
      {!lite && (
        <>
          <mesh geometry={circle}>
            <meshBasicMaterial color="#AEB8C7" transparent opacity={0.12} side={THREE.DoubleSide} />
          </mesh>
          <AxisTriad />
          {[
            [-1.14, 1.14, 0],
            [1.14, 1.14, 0],
            [-1.14, -1.14, 0],
            [1.14, -1.14, 0],
          ].map((p) => (
            <mesh key={p.join(',')} position={p as [number, number, number]}>
              <sphereGeometry args={[0.018, 8, 8]} />
              <meshBasicMaterial color="#C5CAD1" />
            </mesh>
          ))}
        </>
      )}
    </group>
  )
}

export default function BrandForm({ lite = false, pointer, scroll, drag }: Props) {
  const mark = useRef<THREE.Group>(null)
  const rig = useRef<THREE.Group>(null)
  const look = useRef({ x: 0, y: 0 })
  const extra = useRef({ x: 0, y: 0 })
  const pose = useRef({ x: REST_X, y: REST_Y, z: REST_Z })

  const geometry = useMemo(() => createMarkSolid(lite), [lite])
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 28), [geometry])

  const solid = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c5cbd2',
        metalness: 0.34,
        roughness: 0.46,
        envMapIntensity: 0.7,
      }),
    [],
  )
  const edgeMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#2a3038', transparent: true, opacity: 0.22 }),
    [],
  )

  useFrame((state, delta) => {
    const root = mark.current
    if (!root) return
    const dt = Math.min(delta, 0.04)
    const t = state.clock.elapsedTime

    look.current.x += (pointer.current.x - look.current.x) * (1 - Math.exp(-dt * 3.2))
    look.current.y += (pointer.current.y - look.current.y) * (1 - Math.exp(-dt * 3.2))

    const dragEase = drag.current.active ? 10 : 3.4
    extra.current.x += (drag.current.y - extra.current.x) * (1 - Math.exp(-dt * dragEase))
    extra.current.y += (drag.current.x - extra.current.y) * (1 - Math.exp(-dt * dragEase))
    if (!drag.current.active) {
      drag.current.x += (0 - drag.current.x) * (1 - Math.exp(-dt * 1.6))
      drag.current.y += (0 - drag.current.y) * (1 - Math.exp(-dt * 1.6))
    }

    const s = scroll.current
    const yaw = REST_Y + Math.sin(t * 0.18) * 0.16 + look.current.x * 0.12 + extra.current.y
    const pitch = REST_X + look.current.y * 0.07 + extra.current.x + s * 0.22
    const roll = REST_Z + look.current.x * 0.018 - s * 0.04

    pose.current.x += (pitch - pose.current.x) * (1 - Math.exp(-dt * 4))
    pose.current.y += (yaw - pose.current.y) * (1 - Math.exp(-dt * 4))
    pose.current.z += (roll - pose.current.z) * (1 - Math.exp(-dt * 4))

    root.rotation.x = pose.current.x
    root.rotation.y = pose.current.y
    root.rotation.z = pose.current.z
    root.position.y = Math.sin(t * 0.22) * 0.018 + s * 0.22
    root.position.z = -s * 0.55
    root.scale.setScalar((lite ? 0.82 : 1) * (1 - s * 0.16))

    if (rig.current) {
      rig.current.position.x = look.current.x * 0.08
      rig.current.position.y = -look.current.y * 0.06
      rig.current.rotation.z = look.current.x * 0.04
      rig.current.scale.setScalar(1 + s * 0.12)
    }
  })

  return (
    <group position={lite ? [0.06, 0.38, 0] : [0.55, 0.1, 0]}>
      <group ref={mark}>
        <mesh geometry={geometry} material={solid} castShadow={false} />
        <lineSegments geometry={edges} material={edgeMat} />
      </group>
      <group ref={rig}>
        <ConstructionRig lite={Boolean(lite)} />
      </group>
    </group>
  )
}
