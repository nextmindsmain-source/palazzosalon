import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// Slow dust motes in lamp light. Renders only while on screen.
export default function Dust({ count = 220, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const host = ref.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 40)
    camera.position.z = 10

    const dot = document.createElement('canvas')
    dot.width = dot.height = 32
    const ctx = dot.getContext('2d')
    const glow = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    glow.addColorStop(0, 'rgba(255,255,255,1)')
    glow.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, 32, 32)

    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const texture = new THREE.CanvasTexture(dot)
    const material = new THREE.PointsMaterial({
      color: '#e9d6ae',
      map: texture,
      size: 0.11,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    scene.add(new THREE.Points(geometry, material))

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    let raf = null
    let last = 0
    const frame = (now) => {
      const dt = Math.min(50, now - (last || now)) / 1000
      last = now
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += dt * (0.12 + (i % 7) * 0.02)
        positions[i * 3] += Math.sin(now / 2400 + i) * dt * 0.08
        if (positions[i * 3 + 1] > 7) positions[i * 3 + 1] = -7
      }
      geometry.attributes.position.needsUpdate = true
      renderer.render(scene, camera)
      raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && raf === null) raf = requestAnimationFrame(frame)
      if (!entry.isIntersecting && raf !== null) {
        cancelAnimationFrame(raf)
        raf = null
        last = 0
      }
    })
    io.observe(host)

    return () => {
      if (raf !== null) cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      geometry.dispose()
      material.dispose()
      texture.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [count])

  return <div ref={ref} className={`dust ${className}`} aria-hidden="true" />
}
