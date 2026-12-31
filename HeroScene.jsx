import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils } from 'three'
import Cup, { Lid } from './Cup.jsx'
import { Splash, Beans } from './Bits.jsx'
import { BRAND } from '../brand.js'
import { isMobile, reducedMotion } from '../motion.js'

const beans = [
  [-2.3, 1.6, -0.5], [2.3, 1.9, -1], [2.4, -0.9, 0.5],
  [-2.1, -1.7, 0.6], [0.2, 2.45, -0.8], [0, -2.1, 1],
]

export default function HeroScene() {
  const back = useRef(), front = useRef(), lid = useRef(), air = useRef()
  const mouse = useRef({ x: 0, y: 0 })
  const width = useThree((s) => s.viewport.width)
  const mobile = isMobile()

  useEffect(() => {
    const move = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame(({ clock }, dt) => {
    if (reducedMotion()) return
    const t = clock.elapsedTime
    const scroll = Math.min(window.scrollY / window.innerHeight, 1)
    const { x, y } = mouse.current
    // depth jitna zyada, parallax utna zyada
    const layer = (ref, baseX, baseY, depth, phase) => {
      const o = ref.current
      if (!o) return
      o.position.x = MathUtils.damp(o.position.x, baseX + x * depth, 2.5, dt)
      o.position.y = MathUtils.damp(o.position.y, baseY - y * depth * 0.6 + scroll * depth * 5 + Math.sin(t * 0.8 + phase) * 0.09, 2.5, dt)
    }
    layer(back, -1.15, -0.6, 0.08, 0)
    layer(front, 0.75, -0.55, 0.16, 1.6)
    layer(lid, -0.2, 2.05, 0.28, 3)
    layer(air, 0, 0, 0.4, 4)
  })

  return (
    <group scale={Math.min(1, width / 5.4)}>
      <group ref={back} position={[-1.15, -0.6, -0.6]}>
        <Cup
          rotation={[0.05, 0, 0.06]}
          scale={0.9}
          body={{ base: '#3a2317', ridges: true }}
          sleeve={{ base: '#a77c4f', speckle: 'rgba(80,50,25,0.35)', logo: BRAND, logoColor: '#2a180d' }}
        />
      </group>
      <group ref={front} position={[0.75, -0.55, 0.5]} rotation-z={-0.26}>
        <Cup
          lid={false}
          scale={0.85}
          body={{ base: '#e6d8ba', speckle: 'rgba(90,60,35,0.55)' }}
          sleeve={{ base: '#b08657', speckle: 'rgba(80,50,25,0.35)', logo: BRAND, logoColor: '#2a180d' }}
        />
        <Splash position={[0, 1.02, 0]} scale={0.9} />
      </group>
      <group ref={lid} position={[-0.2, 2.05, 0.2]}>
        <Lid rotation={[0.55, 0, 0.35]} scale={0.65} color="#e3d5b8" />
      </group>
      <group ref={air}>
        <Beans positions={mobile ? beans.slice(0, 3) : beans} />
      </group>
    </group>
  )
}