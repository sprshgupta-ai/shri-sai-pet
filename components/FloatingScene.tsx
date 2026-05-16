'use client'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { useRef, useEffect, useState } from 'react'
import * as THREE from 'three'

// Custom hook to cleanly track global scroll percentage across the window
function useScrollPercentage() {
  const [scroll, setScroll] = useState(0)
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight === 0) return
      setScroll(window.scrollY / totalHeight)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  return scroll
}

// Procedural high-fidelity Plastic Bottle Mesh Component
function PlasticContainer({ 
  type, 
  baseColor, 
  initialPos 
}: { 
  type: 'oil' | 'pesticide'; 
  baseColor: string; 
  initialPos: [number, number, number] 
}) {
  const groupRef = useRef<THREE.Group>(null)
  const scrollPercent = useScrollPercentage()
  const [burstFactor, setBurstFactor] = useState(0)

  // Trigger initial entrance explosion on mount
  useEffect(() => {
    let animationFrame: number
    let startTime = Date.now()
    
    const animateBurst = () => {
      const elapsed = (Date.now() - startTime) / 1000
      if (elapsed < 2) {
        // Smooth exponential deceleration curves for the entrance burst
        setBurstFactor(Math.exp(-elapsed * 3.5))
        animationFrame = requestAnimationFrame(animateBurst)
      } else {
        setBurstFactor(0)
      }
    }
    animateBurst()
    return () => cancelAnimationFrame(animationFrame)
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.getElapsedTime()

    // 1. Calculate Target Positions based on Scroll Choreography
    let targetX = initialPos[0]
    let targetY = initialPos[1]
    let targetZ = initialPos[2]
    let targetRotX = time * 0.1 + initialPos[0]
    let targetRotY = time * 0.15 + initialPos[1]

    if (scrollPercent > 0.05 && scrollPercent <= 0.45) {
      // Stage 2: Product Section alignment (gather items on left/right margins)
      if (type === 'pesticide') {
        targetX = -2.2
        targetY = -0.5
        targetZ = 0
      } else {
        targetX = 2.2
        targetY = -0.5
        targetZ = 0
      }
    } else if (scrollPercent > 0.45 && scrollPercent <= 0.80) {
      // Stage 3: Quality Control Inspection (Bring to center, rotate rapidly for display)
      targetX = 0
      targetY = 0
      targetZ = 1.5
      targetRotX = 0
      targetRotY = time * 0.8 // Spun dynamically to show off seams and wall thickness
    } else if (scrollPercent > 0.80) {
      // Stage 4: Order Form (Fade away / push deep into the background depth matrix)
      targetX = initialPos[0] * 2
      targetY = -4
      targetZ = -3
    }

    // 2. Inject the initial high-velocity explosion factor
    if (burstFactor > 0.001) {
      targetX += initialPos[0] * burstFactor * 4
      targetY += initialPos[1] * burstFactor * 4
      targetZ += (initialPos[2] + 4) * burstFactor * 3
    }

    // 3. Low-frequency weightless drift (Antigravity simulation)
    const driftY = Math.sin(time + initialPos[0]) * 0.08
    const driftX = Math.cos(time + initialPos[1]) * 0.05

    // 4. Smooth Linear Interpolation (Lerp) to prevent sudden jerky movements
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX + driftX, 0.08)
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY + driftY, 0.08)
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.08)
    
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08)
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08)
  })

  return (
    <group ref={groupRef}>
      {/* Container Body */}
      <mesh castShadow receiveShadow>
        {type === 'oil' ? (
          <cylinderGeometry args={[0.5, 0.6, 1.6, 32]} />
        ) : (
          <cylinderGeometry args={[0.45, 0.45, 1.3, 32]} />
        )}
        <meshPhysicalMaterial
          color={baseColor}
          roughness={0.15}
          metalness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transmission={0.4} // Gives translucent, semi-transparent plastic polymer look
          thickness={0.8}
          ior={1.5}
        />
      </mesh>

      {/* Container Shoulder & Neck */}
      <mesh position={[0, type === 'oil' ? 0.9 : 0.75, 0]} castShadow>
        <coneGeometry args={[0.5, 0.3, 32]} />
        <meshPhysicalMaterial color={baseColor} roughness={0.15} clearcoat={1.0} transmission={0.4} thickness={0.8} />
      </mesh>

      {/* Industrial Ridged Cap */}
      <mesh position={[0, type === 'oil' ? 1.1 : 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.15, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>

      {/* Integrated Ergonomic Handle for Oil Bottles */}
      {type === 'oil' && (
        <mesh position={[0.35, 0.2, 0]} rotation={[0, 0, Math.PI / 6]} castShadow>
          <boxGeometry args={[0.12, 0.9, 0.2]} />
          <meshPhysicalMaterial color={baseColor} roughness={0.15} clearcoat={1.0} transmission={0.4} thickness={0.8} />
        </mesh>
      )}
    </group>
  )
}

export default function FloatingScene() {
  return (
    <div className="fixed inset-0 z-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 pointer-events-none">
      <Canvas shadows gl={{ antialias: true, alpha: false }}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={60} />
        
        {/* Studio-grade Lighting Setup */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 15, 10]} intensity={1.8} castShadow bias={-0.0001} />
        <pointLight position={[-8, 5, -5]} intensity={1.2} color="#2563eb" />
        <spotLight position={[0, 10, 2]} intensity={1.5} angle={0.6} penumbra={1} color="#38bdf8" />

        {/* Array of floating plastic container lines */}
        <PlasticContainer type="pesticide" baseColor="#0ea5e9" initialPos={[-1.8, 1.3, 0]} />
        <PlasticContainer type="oil" baseColor="#f59e0b" initialPos={[1.6, 0.9, -0.5]} />
        <PlasticContainer type="pesticide" baseColor="#0284c7" initialPos={[-1.2, -1.2, 0.5]} />
        <PlasticContainer type="oil" baseColor="#d97706" initialPos={[1.9, -1.1, -0.2]} />
        <PlasticContainer type="oil" baseColor="#f59e0b" initialPos={[-0.5, 2.0, -1.0]} />
        <PlasticContainer type="pesticide" baseColor="#38bdf8" initialPos={[0.5, -2.2, -0.8]} />

        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  )
}