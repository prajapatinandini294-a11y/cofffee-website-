import { useMemo, useRef, useLayoutEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { reducedMotion } from '../motion.js'

const coffee = { color: '#6b3616', roughness: 0.08, metalness: 0.15 }

// Bean: chapta sphere jisme beech mein groove kata gaya hai
function beanGeometry() {
  const geo = new THREE.SphereGeometry(1, 32, 24)
  const p = geo.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
    const groove = z > 0 ? Math.exp(-((x - Math.sin(y * 2.5) * 0.12) ** 2) / 0.012) * 0.28 : 0
    p.setXYZ(i, x * 0.72, y, z * 0.48 - groove)
  }
  geo.computeVertexNormals()
  return geo
}

// Tube jo sire ki taraf patli hoti jaati hai
function streamGeometry(points, radius) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
  const seg = 60, radial = 12
  const geo = new THREE.TubeGeometry(curve, seg, radius, radial, false)
  const p = geo.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i <= seg; i++) {
    const t = i / seg
    const centre = curve.getPointAt(t)
    const s = (1 - t) * (1 + 0.25 * Math.sin(t * 17)) + 0.06
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j
      v.fromBufferAttribute(p, k).sub(centre).multiplyScalar(s).add(centre)
      p.setXYZ(k, v.x, v.y, v.z)
    }
  }
  geo.computeVertexNormals()
  return geo
}

const streams = [
  [[[0, 0, 0], [-0.2, 0.7, 0.1], [-0.8, 1.15, 0.2], [-1.35, 0.95, 0.2]], 0.34],
  [[[0.1, 0, 0], [0.25, 0.9, 0], [0.2, 1.6, -0.1], [-0.15, 1.95, -0.1]], 0.3],
  [[[0.3, 0, 0], [0.75, 0.6, 0.2], [1.25, 0.7, 0.3], [1.6, 0.35, 0.3]], 0.25],
  [[[-0.3, 0, 0.3], [-0.65, 0.35, 0.6], [-1.05, 0.2, 0.7]], 0.18],
]

const drops = [
  [-1.6, 1.25, 0.2, 0.11], [-1.85, 0.7, 0.3, 0.06], [-0.35, 2.3, 0, 0.09],
  [0.55, 1.85, 0.3, 0.07], [1.85, 0.75, 0.2, 0.1], [1.95, 0.05, 0.4, 0.06],
  [0.95, 1.35, -0.3, 0.05], [-0.95, 1.7, 0.4, 0.07],
]

export function Splash(props) {
  const geos = useMemo(() => streams.map(([pts, r]) => streamGeometry(pts, r)), [])
  const ref = useRef()
  useFrame(({ clock }) => {
    if (reducedMotion()) return
    const w = Math.sin(clock.elapsedTime * 1.2) * 0.03
    ref.current.scale.set(1 - w, 1 + w, 1 - w)
  })
  return (
    <group {...props}>
      <group ref={ref}>
        {geos.map((g, i) => (
          <mesh key={i} geometry={g}><meshStandardMaterial {...coffee} /></mesh>
        ))}
      </group>
      {drops.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} scale={[r, r * 1.3, r]}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial {...coffee} />
        </mesh>
      ))}
    </group>
  )
}

export function Beans({ positions }) {
  const geo = useMemo(beanGeometry, [])
  const group = useRef()
  useLayoutEffect(() => {
    group.current.children.forEach((b, i) => b.rotation.set(i * 1.3, i * 0.7, i * 2.1))
  }, [])
  useFrame(({ clock }, dt) => {
    if (reducedMotion()) return
    group.current.children.forEach((b, i) => {
      b.rotation.x += dt * 0.25
      b.rotation.y += dt * 0.18
      b.position.y = positions[i][1] + Math.sin(clock.elapsedTime * 0.7 + i * 2) * 0.1
    })
  })
  return (
    <group ref={group}>
      {positions.map((p, i) => (
        <mesh key={i} position={p} geometry={geo} scale={0.16}>
          <meshStandardMaterial color="#4a2612" roughness={0.45} />
        </mesh>
      ))}
    </group>
  )
}