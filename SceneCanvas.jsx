import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { isMobile, reducedMotion } from '../motion.js'

// Canvas tabhi render hota hai jab screen par ho (battery aur 60fps ke liye).
export default function SceneCanvas({ children, z = 9 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)
  const [fontsReady, setFontsReady] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(ref.current)
    // Cup logo canvas par draw hota hai, isliye font pehle load karna zaroori hai
    Promise.resolve(document.fonts?.load('700 80px "Playfair Display"'))
      .finally(() => setFontsReady(true))
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, z], fov: 35 }}
        dpr={isMobile() ? [1, 1.25] : [1, 1.75]}
        gl={{ alpha: true, antialias: true }}
        frameloop={reducedMotion() ? 'demand' : visible ? 'always' : 'never'}
        style={{ touchAction: 'pan-y' }}
      >
        <ambientLight intensity={0.9} color="#ffe9d0" />
        <directionalLight position={[4, 5, 6]} intensity={2.2} color="#fff1dc" />
        <directionalLight position={[-6, 2, -3]} intensity={1.6} color="#d8934f" />
        {fontsReady && children}
      </Canvas>
    </div>
  )
}