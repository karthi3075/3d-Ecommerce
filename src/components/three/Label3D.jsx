import * as THREE from 'three'
import { useMemo } from 'react'

export default function Label3D({ text, sub, color = '#16a34a', scale = 1 }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 160
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = 'rgba(255,255,255,0.95)'
    ctx.roundRect(6, 6, 500, 148, 24)
    ctx.fill()
    ctx.fillStyle = color
    ctx.roundRect(6, 6, 500, 56, [24, 24, 0, 0])
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 34px Inter, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(text, 256, 47)
    ctx.fillStyle = '#1f2937'
    ctx.font = '30px Inter, sans-serif'
    ctx.fillText(sub || '', 256, 118)
    const tex = new THREE.CanvasTexture(canvas)
    tex.anisotropy = 4
    return tex
  }, [text, sub, color])

  return (
    <mesh position={[0, 1.05 * scale, 0]} scale={scale}>
      <planeGeometry args={[1.4, 0.44]} />
      <meshBasicMaterial map={texture} transparent side={THREE.DoubleSide} />
    </mesh>
  )
}