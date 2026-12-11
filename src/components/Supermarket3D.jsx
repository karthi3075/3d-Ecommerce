import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import Shelf from './three/Shelf'
import { products } from '../data/products'

const SHELF_ROWS = [
  { cat: 'fruits', pos: [-6, 0, -6] },
  { cat: 'dairy', pos: [-6, 0, 0] },
  { cat: 'bakery', pos: [-6, 0, 6] },
  { cat: 'beverages', pos: [6, 0, -6] },
  { cat: 'snacks', pos: [6, 0, 0] },
  { cat: 'grocery', pos: [6, 0, 6] },
  { cat: 'personal', pos: [0, 0, -10], rotY: Math.PI / 2 },
  { cat: 'frozen', pos: [0, 0, -14], rotY: Math.PI / 2 },
]

function CameraRig({ target, setTarget }) {
  const { camera } = useThree()
  const keys = useRef({})
  const yaw = useRef(0)
  const pitch = useRef(-0.15)
  const dragging = useRef(false)
  const look = useRef(new THREE.Vector3(0, 1, -10))

  useEffect(() => {
    const down = (e) => {
      if (e.target.closest('.ui-overlay')) return
      dragging.current = true
    }
    const up = () => (dragging.current = false)
    const move = (e) => {
      if (!dragging.current) return
      yaw.current -= e.movementX * 0.004
      pitch.current = THREE.MathUtils.clamp(pitch.current - e.movementY * 0.003, -0.5, 0.4)
    }
    const key = (e, isDown) => (keys.current[e.key.toLowerCase()] = isDown)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    window.addEventListener('mousemove', move)
    window.addEventListener('keydown', (e) => key(e, true))
    window.addEventListener('keyup', (e) => key(e, false))
    return () => {
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('keydown', (e) => key(e, true))
      window.removeEventListener('keyup', (e) => key(e, false))
    }
  }, [])

  useFrame((_, delta) => {
    const speed = 6 * delta
    const dir = new THREE.Vector3()
    camera.getWorldDirection(dir)
    dir.y = 0
    dir.normalize()
    const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0))

    if (keys.current['w'] || keys.current['arrowup']) setTarget(target.clone().addScaledVector(dir, speed))
    if (keys.current['s'] || keys.current['arrowdown']) setTarget(target.clone().addScaledVector(dir, -speed))
    if (keys.current['a'] || keys.current['arrowleft']) setTarget(target.clone().addScaledVector(right, -speed))
    if (keys.current['d'] || keys.current['arrowright']) setTarget(target.clone().addScaledVector(right, speed))

    const clamped = target.clone()
    clamped.x = THREE.MathUtils.clamp(clamped.x, -11, 11)
    clamped.z = THREE.MathUtils.clamp(clamped.z, -15, 11)
    clamped.y = 2.2

    camera.position.lerp(clamped, 1 - Math.pow(0.0001, delta))
    const lx = camera.position.x + Math.sin(yaw.current)
    const lz = camera.position.z - Math.cos(yaw.current)
    look.current.lerp(new THREE.Vector3(lx, 2.2 + Math.sin(pitch.current) * 8, lz), 1 - Math.pow(0.0001, delta))
    camera.lookAt(look.current)
  })
  return null
}

export default function Supermarket3D({ filter, onSelect }) {
  const [target, setTarget] = useState(new THREE.Vector3(0, 2.2, 10))
  const visible = filter === 'all' ? SHELF_ROWS : SHELF_ROWS.filter((s) => s.cat === filter)

  return (
    <Canvas shadows camera={{ position: [0, 2.2, 10], fov: 60 }} className="!absolute inset-0">
      <color attach="background" args={['#0f172a']} />
      <fog attach="fog" args={['#0f172a', 20, 45]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[8, 12, 6]} intensity={1.2} castShadow shadow-mapSize={[2048, 2048]} />
      <pointLight position={[-6, 5, -6]} intensity={0.6} color="#facc15" />
      <pointLight position={[6, 5, 6]} intensity={0.6} color="#4ade80" />

      {/* floor + walls */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#d1d5db" roughness={0.8} />
      </mesh>
      {[[0, 3, -18], [0, 3, 14]].map((p, i) => (
        <mesh key={i} position={p}>
          <planeGeometry args={[40, 8]} />
          <meshStandardMaterial color={i === 0 ? '#dcfce7' : '#fef9c3'} />
        </mesh>
      ))}
      {[[-14, 3, 0, Math.PI / 2], [14, 3, 0, -Math.PI / 2]].map((p, i) => (
        <mesh key={i} position={[p[0], p[1], p[2]]} rotation={[0, p[3], 0]}>
          <planeGeometry args={[40, 8]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>
      ))}

      {visible.map((s) => (
        <Shelf key={s.cat} categoryId={s.cat} position={s.pos} rotationY={s.rotY || 0} products={products} onSelect={onSelect} />
      ))}

      {/* billing counter */}
      <group position={[0, 0, 12]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[4, 1.1, 1.4]} />
          <meshStandardMaterial color="#16a34a" />
        </mesh>
        <mesh position={[0, 1.2, -0.3]}>
          <boxGeometry args={[1.2, 0.7, 0.15]} />
          <meshStandardMaterial color="#111827" emissive="#22c55e" emissiveIntensity={0.4} />
        </mesh>
      </group>

      <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={30} blur={2} />
      <Environment preset="city" />
      <CameraRig target={target} setTarget={setTarget} />
    </Canvas>
  )
}