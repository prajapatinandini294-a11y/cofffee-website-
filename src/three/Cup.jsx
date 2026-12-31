import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { makeTexture } from './textures.js'

const radiusAt = (y) => 0.74 + ((y + 1.3) / 2.6) * 0.26

export function Lid({ color = '#241812', ...props }) {
  const mat = <meshStandardMaterial color={color} roughness={0.35} />
  return (
    <group {...props}>
      <mesh><cylinderGeometry args={[1.08, 1.08, 0.14, 64]} />{mat}</mesh>
      <mesh position-y={0.15}><cylinderGeometry args={[0.9, 1.01, 0.18, 64]} />{mat}</mesh>
      <mesh position-y={0.25} rotation-x={Math.PI / 2}><torusGeometry args={[0.8, 0.055, 16, 64]} />{mat}</mesh>
      <mesh position={[0, 0.27, 0.55]}><boxGeometry args={[0.28, 0.06, 0.14]} />{mat}</mesh>
    </group>
  )
}

export default function Cup({ body, sleeve, lid = true, ...props }) {
  const bodyMap = useMemo(() => makeTexture(body), [])
  const sleeveMap = useMemo(() => makeTexture(sleeve), [])
  useEffect(() => () => { bodyMap.dispose(); sleeveMap.dispose() }, [bodyMap, sleeveMap])

  return (
    <group {...props}>
      <mesh>
        <cylinderGeometry args={[1, 0.74, 2.6, 64, 1, true, Math.PI]} />
        <meshStandardMaterial map={bodyMap} roughness={0.75} side={THREE.DoubleSide} />
      </mesh>
      <mesh position-y={-0.1}>
        <cylinderGeometry args={[radiusAt(0.45) + 0.035, radiusAt(-0.65) + 0.035, 1.1, 64, 1, true, Math.PI]} />
        <meshStandardMaterial map={sleeveMap} roughness={0.95} />
      </mesh>
      <mesh position-y={-1.3} rotation-x={Math.PI / 2}>
        <circleGeometry args={[0.74, 64]} />
        <meshStandardMaterial color="#2a1b12" side={THREE.DoubleSide} />
      </mesh>
      <mesh position-y={1.3} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1, 0.045, 12, 64]} />
        <meshStandardMaterial color="#d9cbb0" />
      </mesh>
      {lid ? (
        <Lid position-y={1.36} />
      ) : (
        <mesh position-y={1.22} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[0.97, 64]} />
          <meshStandardMaterial color="#5a2f14" roughness={0.15} />
        </mesh>
      )}
    </group>
  )
}