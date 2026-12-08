import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MathUtils } from 'three'

function OrbFallback() {
  return (
    <div className="orb-fallback" aria-hidden="true">
      <span className="orb-fallback-core" />
      <span className="orb-fallback-ring orb-fallback-ring-one" />
      <span className="orb-fallback-ring orb-fallback-ring-two" />
      <span className="orb-fallback-ring orb-fallback-ring-three" />
    </div>
  )
}

function MobileFrameScheduler({ active }) {
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    if (!active) return undefined

    let frameId
    let lastFrame = 0

    function scheduleFrame(timestamp) {
      if (timestamp - lastFrame >= 1000 / 30) {
        invalidate()
        lastFrame = timestamp
      }

      frameId = window.requestAnimationFrame(scheduleFrame)
    }

    invalidate()
    frameId = window.requestAnimationFrame(scheduleFrame)

    return () => window.cancelAnimationFrame(frameId)
  }, [active, invalidate])

  return null
}

function Orb({ isMobile }) {
  const root = useRef()
  const rings = useRef([])
  const accentMaterial = useRef()

  useEffect(() => {
    const updateAccent = () => {
      const accent = getComputedStyle(document.documentElement)
        .getPropertyValue('--theme-accent')
        .trim()

      if (accent) accentMaterial.current?.color.set(accent)
    }

    updateAccent()
    const observer = new MutationObserver(updateAccent)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    return () => observer.disconnect()
  }, [])

  useFrame((state, delta) => {
    if (!root.current) return

    const elapsed = state.clock.elapsedTime
    root.current.rotation.y += delta * 0.12
    root.current.rotation.x = MathUtils.damp(
      root.current.rotation.x,
      Math.sin(elapsed * 0.24) * 0.035 + (isMobile ? 0 : state.pointer.y * 0.12),
      2,
      delta,
    )
    root.current.rotation.z = MathUtils.damp(
      root.current.rotation.z,
      Math.sin(elapsed * 0.18) * 0.025 + (isMobile ? 0 : -state.pointer.x * 0.12),
      2,
      delta,
    )
    root.current.position.y = Math.sin(elapsed * 0.42) * 0.075

    rings.current.forEach((ring, index) => {
      if (ring) ring.rotation.z += delta * (index % 2 === 0 ? 0.055 : -0.04)
    })
  })

  return (
    <group ref={root}>
      <group scale={0.85}>
        <mesh>
          <sphereGeometry args={[1.06, isMobile ? 32 : 64, isMobile ? 32 : 64]} />
          <meshPhysicalMaterial
            color="#b9c9dc"
            metalness={0.78}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.12}
            iridescence={0.22}
            iridescenceIOR={1.25}
          />
        </mesh>

        <mesh scale={1.035}>
          <sphereGeometry args={[1.06, isMobile ? 24 : 48, isMobile ? 24 : 48]} />
          {isMobile ? (
            <meshStandardMaterial
              color="#dce8f4"
              metalness={0.18}
              roughness={0.2}
              transparent
              opacity={0.24}
            />
          ) : (
            <meshPhysicalMaterial
              color="#dce8f4"
              metalness={0.18}
              roughness={0.08}
              transmission={0.22}
              thickness={0.8}
              transparent
              opacity={0.34}
            />
          )}
        </mesh>

        {[1.48, 1.68, 1.86].map((radius, index) => (
          <mesh
            key={radius}
            ref={(element) => {
              rings.current[index] = element
            }}
            rotation={[
              index === 1 ? 1.05 : 0.48,
              index === 2 ? 0.82 : -0.32,
              index * 0.55,
            ]}
          >
            <torusGeometry
              args={[radius, index === 1 ? 0.009 : 0.014, isMobile ? 6 : 12, isMobile ? 64 : 160]}
            />
            <meshStandardMaterial
              ref={index === 0 ? accentMaterial : undefined}
              color={index === 0 ? '#7C9CFF' : '#9eb6d1'}
              metalness={0.78}
              roughness={0.27}
              emissive={index === 0 ? '#7C9CFF' : '#15273d'}
              emissiveIntensity={index === 0 ? 0.5 : 0.18}
            />
          </mesh>
        ))}
      </group>

      <pointLight position={[3, 2.2, 3]} intensity={16} color="#80bfff" />
      <pointLight position={[-3, -1.5, 2]} intensity={10} color="#53d8ed" />
      <pointLight position={[0, 3, -3]} intensity={18} color="#e1efff" />
    </group>
  )
}

function Scene({ active, isMobile }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 38 }}
      dpr={isMobile ? 1 : [1, 1.5]}
      frameloop={!active ? 'never' : isMobile ? 'demand' : 'always'}
      gl={{
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'low-power',
      }}
      fallback={<OrbFallback />}
      aria-hidden="true"
    >
      <ambientLight intensity={0.65} />
      <Orb isMobile={isMobile} />
      {isMobile && <MobileFrameScheduler active={active} />}
    </Canvas>
  )
}

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl')

    if (!context) return false

    context.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

export default function HeroScene() {
  const sceneRef = useRef(null)
  const [webglAvailable, setWebglAvailable] = useState(false)
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia('(max-width: 1023px)').matches,
  )
  const [isVisible, setIsVisible] = useState(true)
  const [isPageVisible, setIsPageVisible] = useState(() => !document.hidden)

  useEffect(() => {
    setWebglAvailable(canUseWebGL())
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 1023px)')
    const updateScreenSize = (event) => setIsMobile(event.matches)

    mediaQuery.addEventListener('change', updateScreenSize)
    return () => mediaQuery.removeEventListener('change', updateScreenSize)
  }, [])

  useEffect(() => {
    const element = sceneRef.current
    if (!element) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: '100px' },
    )
    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updatePageVisibility = () => setIsPageVisible(!document.hidden)

    document.addEventListener('visibilitychange', updatePageVisibility)
    return () => document.removeEventListener('visibilitychange', updatePageVisibility)
  }, [])

  if (!webglAvailable) return <OrbFallback />

  return (
    <div ref={sceneRef} className="hero-scene-canvas" aria-hidden="true">
      <Scene active={isVisible && isPageVisible} isMobile={isMobile} />
    </div>
  )
}
