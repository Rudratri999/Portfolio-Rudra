import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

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

function Orb() {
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
    root.current.rotation.x = THREE.MathUtils.damp(
      root.current.rotation.x,
      state.pointer.y * 0.12,
      2,
      delta,
    )
    root.current.rotation.z = THREE.MathUtils.damp(
      root.current.rotation.z,
      -state.pointer.x * 0.12,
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
          <sphereGeometry args={[1.06, 64, 64]} />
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
          <sphereGeometry args={[1.06, 48, 48]} />
          <meshPhysicalMaterial
            color="#dce8f4"
            metalness={0.18}
            roughness={0.08}
            transmission={0.22}
            thickness={0.8}
            transparent
            opacity={0.34}
          />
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
            <torusGeometry args={[radius, index === 1 ? 0.009 : 0.014, 12, 160]} />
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

function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 38 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      fallback={<OrbFallback />}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.65} />
        <Orb />
      </Suspense>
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
  const [webglAvailable, setWebglAvailable] = useState(false)

  useEffect(() => {
    setWebglAvailable(canUseWebGL())
  }, [])

  if (!webglAvailable) return <OrbFallback />

  return (
    <div className="hero-scene-canvas" aria-hidden="true">
      <Scene />
    </div>
  )
}
