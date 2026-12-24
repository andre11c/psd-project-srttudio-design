import * as THREE from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { MARK_MODULE, MARK_PATH } from '../../lib/geometry'

export function roundedRectShape(width: number, height: number, radius: number) {
  const w = width / 2
  const h = height / 2
  const r = Math.min(radius, w, h)
  const shape = new THREE.Shape()
  shape.moveTo(-w + r, -h)
  shape.lineTo(w - r, -h)
  shape.absarc(w - r, -h + r, r, -Math.PI / 2, 0, false)
  shape.lineTo(w, h - r)
  shape.absarc(w - r, h - r, r, 0, Math.PI / 2, false)
  shape.lineTo(-w + r, h)
  shape.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI, false)
  shape.lineTo(-w, -h + r)
  shape.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5, false)
  return shape
}

/** Single solid: union silhouette of the two brand modules, extruded. */
export function createMarkSolid(lite = false) {
  const loader = new SVGLoader()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${MARK_PATH}"/></svg>`
  const path = loader.parse(svg).paths[0]
  const shape = path?.toShapes(true)[0]
  if (!shape) {
    throw new Error('Brand mark path could not be parsed')
  }
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: lite ? 14 : 20,
    bevelEnabled: !lite,
    bevelThickness: 0.9,
    bevelSize: 0.7,
    bevelSegments: 1,
    curveSegments: lite ? 8 : 18,
  })
  geometry.rotateX(Math.PI)
  geometry.scale(0.012, 0.012, 0.012)
  geometry.center()
  geometry.computeVertexNormals()
  return geometry
}

export function createModuleGeometry(lite = false) {
  const side = 1.62
  const radius = side * (MARK_MODULE.radius / MARK_MODULE.size)
  const shape = roundedRectShape(side, side, radius)
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: lite ? 0.16 : 0.24,
    bevelEnabled: !lite,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: lite ? 1 : 2,
    curveSegments: lite ? 8 : 12,
  })
  geometry.center()
  return geometry
}

export const MODULE_OFFSET = 1.62 * (MARK_MODULE.offset / MARK_MODULE.size) * 0.5
