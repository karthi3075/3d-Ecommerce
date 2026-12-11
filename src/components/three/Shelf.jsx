import { useMemo } from 'react'
import Product3D from './Product3D'
import { categories } from '../../data/products'
import * as THREE from 'three'

export default function Shelf({ categoryId, position, rotationY = 0, products, onSelect }) {
  const cat = categories.find((c) => c.id === categoryId)
  const items = useMemo(() => products.filter((p) => p.category === categoryId).slice(0, 4), [products, categoryId])

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* frame */}
      <mesh position={[0, 1.1, -0.35]} castShadow>
        <boxGeometry args={[4.6, 2.2, 0.1]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      {[0.35, 1.1, 1.85].map((y) => (
        <mesh key={y} position={[0, y, 0]} receiveShadow castShadow>
          <boxGeometry args={[4.6, 0.08, 1.0]} />
          <meshStandardMaterial color={cat.color} roughness={0.5} />
        </mesh>
      ))}
      {/* category sign */}
      <mesh position={[0, 2.6, 0]}>
        <boxGeometry args={[3.4, 0.5, 0.1]} />
        <meshStandardMaterial color={cat.color} />
      </mesh>
      {items.map((p, i) => (
        <Product3D
          key={p.id}
          product={p}
          position={[-1.6 + (i % 4) * 1.05, [0.75, 1.5, 2.25][Math.floor(i / 4)] || 0.75, 0]}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}