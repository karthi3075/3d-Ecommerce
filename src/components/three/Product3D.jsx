import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import Label3D from './Label3D'
import { formatINR } from '../../utils/calculateBill'
import * as THREE from 'three'

const GEOMETRY = {
  box: <boxGeometry args={[0.5, 0.6, 0.5]} />,
  sphere: <sphereGeometry args={[0.32, 24, 24]} />,
  cylinder: <cylinderGeometry args={[0.26, 0.26, 0.6, 24]} />,
  capsule: <capsuleGeometry args={[0.24, 0.4, 8, 16]} />,
}

export default function Product3D({ product, position, onSelect }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * (hovered ? 1.6 : 0.35)
    const target = hovered ? 1.35 : 1
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, target, delta * 8))
  })

  return (
    <group position={position}>
      <group
        ref={ref}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(product)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
      >
        <mesh castShadow>
          {GEOMETRY[product.shape] || GEOMETRY.box}
          <meshStandardMaterial color={product.color} roughness={0.35} metalness={0.1} />
        </mesh>
      </group>
      <Label3D text={product.name} sub={formatINR(product.price) + ' / ' + product.unit} color="#16a34a" />
    </group>
  )
}