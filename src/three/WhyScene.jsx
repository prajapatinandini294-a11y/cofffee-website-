import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils } from 'three'
import Cup from './Cup.jsx'
import { BRAND } from '../brand.js'
import { reducedMotion } from '../motion.js'

export default function WhyScene({ progress }) {
  const ref = useRef()
  const width = useThree((s) => s.viewport.width)

  useFrame((_, dt) => {
    if (reducedMotion()) return
    const p = progress.current
    const o = ref.current
    o.rotation.y = MathUtils.damp(o.rotation.y, (p - 0.5) * Math.PI * 2, 4, dt)
    o.scale.setScalar(MathUtils.damp(o.scale.x, (0.85 + p * 0.3) * Math.min(1, width / 2.8), 4, dt))
  })

  return (
    <group ref={ref} scale={Math.min(1, width / 2.8)}>
      <Cup
        position-y={-0.15}
        body={{ base: '#e6d8ba', speckle: 'rgba(90,60,35,0.55)' }}
        sleeve={{ base: '#6b4226', speckle: 'rgba(30,15,5,0.35)', logo: BRAND }}
      />
    </group>
  )
}