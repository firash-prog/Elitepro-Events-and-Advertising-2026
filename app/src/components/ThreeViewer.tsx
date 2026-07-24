import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Procedural exhibition stand rendered in WebGL.
 * Drag to orbit; slow auto-rotation when idle.
 */
export default function ThreeViewer({ className = '' }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current!
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(6.2, 4.2, 7.4)
    camera.lookAt(0, 1.2, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    const coarse = window.matchMedia('(pointer: coarse)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.5 : 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    mount.appendChild(renderer.domElement)

    // ---------- Lights ----------
    scene.add(new THREE.AmbientLight(0xffffff, 0.35))
    const key = new THREE.DirectionalLight(0xfff2d9, 1.4)
    key.position.set(5, 9, 6)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    scene.add(key)
    const emerald = new THREE.PointLight(0x00e6a1, 12, 14)
    emerald.position.set(-2.6, 2.4, 1.6)
    scene.add(emerald)
    const gold = new THREE.PointLight(0xd4af37, 14, 16)
    gold.position.set(2.8, 2.8, 2.2)
    scene.add(gold)

    // ---------- Materials ----------
    const matWhite = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.35, metalness: 0.1 })
    const matDark = new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: 0.55, metalness: 0.3 })
    const matFloor = new THREE.MeshStandardMaterial({ color: 0x2a2f3a, roughness: 0.4, metalness: 0.45 })
    const matGoldGlow = new THREE.MeshStandardMaterial({
      color: 0xd4af37, emissive: 0xd4af37, emissiveIntensity: 1.6, roughness: 0.3,
    })
    const matEmeraldGlow = new THREE.MeshStandardMaterial({
      color: 0x00e6a1, emissive: 0x00e6a1, emissiveIntensity: 1.8, roughness: 0.3,
    })
    const matScreen = new THREE.MeshStandardMaterial({
      color: 0x0a2a3a, emissive: 0x1499c8, emissiveIntensity: 1.1, roughness: 0.2,
    })

    const stand = new THREE.Group()
    scene.add(stand)

    const box = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0, cast = true) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
      mesh.position.set(x, y, z)
      mesh.castShadow = cast
      mesh.receiveShadow = true
      stand.add(mesh)
      return mesh
    }

    // Platform + edge lighting
    box(6.4, 0.18, 4.6, matFloor, 0, 0.09, 0)
    box(6.4, 0.06, 0.08, matGoldGlow, 0, 0.19, 2.31, false)
    box(6.4, 0.06, 0.08, matGoldGlow, 0, 0.19, -2.31, false)

    // Back wall + brand wall texture (real project render)
    box(6.4, 3.4, 0.16, matWhite, 0, 1.88, -2.22)
    const texLoader = new THREE.TextureLoader()
    texLoader.load('/media/case-aramco-stand.webp', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(4.6, 2.6),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })
      )
      panel.position.set(-0.7, 1.9, -2.12)
      stand.add(panel)
    })

    // Illuminated brand ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.07, 24, 64), matEmeraldGlow)
    ring.position.set(2.25, 2.15, -2.05)
    stand.add(ring)

    // Media screen
    box(1.1, 0.72, 0.06, matScreen, 2.25, 1.15, -2.08, false)

    // Floating canopy
    box(3.6, 0.14, 2.6, matWhite, -1.2, 3.6, -0.6)
    box(3.6, 0.05, 0.06, matEmeraldGlow, -1.2, 3.52, 0.72, false)

    // Hanging pendant lights
    for (let i = 0; i < 4; i++) {
      const x = -2.4 + i * 0.8
      box(0.02, 0.9, 0.02, matDark, x, 3.1, 0.1, false)
      box(0.34, 0.14, 0.34, matGoldGlow, x, 2.62, 0.1, false)
    }

    // Reception counter (curved base + top)
    const counter = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 1.05, 32, 1, false, 0, Math.PI), matWhite)
    counter.position.set(2.2, 0.7, 1.1)
    counter.rotation.y = Math.PI
    counter.castShadow = true
    stand.add(counter)
    box(1.8, 0.07, 0.5, matGoldGlow, 2.2, 1.26, 1.1, false)

    // Bar table + stools
    box(1.5, 0.06, 0.6, matWhite, -1.4, 1.05, 1.2)
    box(0.07, 1.02, 0.07, matDark, -1.4, 0.53, 1.2)
    for (let i = 0; i < 3; i++) {
      const sx = -2.2 + i * 0.8
      const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 20), matDark)
      stool.position.set(sx, 0.62, 2.0)
      stool.castShadow = true
      stand.add(stool)
      box(0.04, 0.58, 0.04, matDark, sx, 0.31, 2.0, false)
    }

    // Ground shadow-catcher
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(9, 48),
      new THREE.ShadowMaterial({ opacity: 0.35 })
    )
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    scene.add(ground)

    // ---------- Interaction ----------
    let dragging = false, px = 0, vel = 0.0035, rotY = 0.4, rotX = 0
    const onDown = (e: PointerEvent) => { dragging = true; px = e.clientX; mount.setPointerCapture(e.pointerId) }
    const onMoveDrag = (e: PointerEvent) => {
      if (!dragging) return
      const d = (e.clientX - px) * 0.008
      rotY += d
      vel = d * 0.6
      px = e.clientX
    }
    const onUp = () => { dragging = false }
    mount.addEventListener('pointerdown', onDown)
    mount.addEventListener('pointermove', onMoveDrag)
    mount.addEventListener('pointerup', onUp)
    mount.addEventListener('pointercancel', onUp)

    const resize = () => {
      const r = mount.getBoundingClientRect()
      renderer.setSize(r.width, r.height)
      camera.aspect = r.width / r.height
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    let raf = 0
    const animate = () => {
      if (!dragging) {
        vel += (0.0035 - vel) * 0.04 // ease back to idle spin
        rotY += vel
        rotX += (0 - rotX) * 0.05
      }
      stand.rotation.y = rotY
      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mount.removeEventListener('pointerdown', onDown)
      mount.removeEventListener('pointermove', onMoveDrag)
      mount.removeEventListener('pointerup', onUp)
      mount.removeEventListener('pointercancel', onUp)
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className={`touch-pan-y cursor-grab active:cursor-grabbing ${className}`} />
}
