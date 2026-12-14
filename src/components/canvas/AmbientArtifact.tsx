import { useEffect, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type { MotionValue } from 'framer-motion'
import * as THREE from 'three'
import { useMotionPreference } from '../../hooks/useMotionPreference'

type PointerTarget = { x: number; y: number }

function WireArtifact({
  pointer,
  scrollProgress,
}: {
  pointer: RefObject<PointerTarget>
  scrollProgress?: MotionValue<number>
}) {
  const scroll = useRef<THREE.Group>(null)
  const tilt = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const easedScroll = useRef(0)
  const time = useRef(0)

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.1)
    const scrollGroup = scroll.current
    const spinGroup = spin.current
    const tiltGroup = tilt.current
    if (!scrollGroup || !spinGroup || !tiltGroup) return

    time.current += d
    spinGroup.rotation.y += d * 0.16
    spinGroup.rotation.x = Math.sin(time.current * 0.18) * 0.12

    const target = pointer.current
    tiltGroup.rotation.x = THREE.MathUtils.damp(tiltGroup.rotation.x, target.y * -0.22, 3, d)
    tiltGroup.rotation.y = THREE.MathUtils.damp(tiltGroup.rotation.y, target.x * 0.3, 3, d)

    // Scroll progress is read straight from the MotionValue: no React re-render.
    easedScroll.current = THREE.MathUtils.damp(
      easedScroll.current,
      scrollProgress?.get() ?? 0,
      6,
      d,
    )
    const s = easedScroll.current
    scrollGroup.rotation.y = s * 0.9
    scrollGroup.rotation.x = s * 0.35
    scrollGroup.position.y = s * 0.8
    scrollGroup.scale.setScalar(1 - s * 0.22)
  })

  return (
    <group ref={scroll}>
      <group ref={tilt} position={[1.4, 0.1, 0]}>
        <group ref={spin}>
          <mesh>
            <icosahedronGeometry args={[1.55, 1]} />
            <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.32} depthWrite={false} />
          </mesh>
          <mesh rotation={[0.42, 0.8, 0.2]}>
            <icosahedronGeometry args={[1.05, 0]} />
            <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.26} depthWrite={false} />
          </mesh>
          <mesh rotation={[0.9, 0.3, 0.6]}>
            <octahedronGeometry args={[0.55, 0]} />
            <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.38} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

export default function AmbientArtifact({
  className,
  scrollProgress,
}: {
  className?: string
  scrollProgress?: MotionValue<number>
}) {
  const { fine } = useMotionPreference()
  const host = useRef<HTMLDivElement>(null)
  const pointer = useRef<PointerTarget>({ x: 0, y: 0 })
  const [inView, setInView] = useState(true)

  const enabled = fine

  useEffect(() => {
    if (!enabled) return
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled])

  useEffect(() => {
    const node = host.current
    if (!enabled || !node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(node)
    return () => observer.disconnect()
  }, [enabled])

  if (!enabled) return null

  return (
    <div ref={host} aria-hidden="true" className={className}>
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.5]}
        flat
        camera={{ position: [0, 0, 4.4], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <WireArtifact pointer={pointer} scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  )
}
