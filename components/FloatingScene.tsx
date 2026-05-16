'use client'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Float } from '@react-three/drei'
import { useRef, useEffect, useState } from 'react'
import * as THREE from 'three'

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

function PetPreform({ color, initialPos }: { color: string; initialPos: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null)
  const scrollPercent = useScrollPercentage()

  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.getElapsedTime()

    let targetX = initialPos[0]
    let targetY = initialPos[1]
    let targetZ = initialPos[2]
    
    if (scrollPercent > 0.1 && scrollPercent < 0.6) {
      targetX = initialPos[0] * 1.5
      targetY = initialPos[1] - (scrollPercent * 5)
    }

    const driftY = Math.sin(time + initialPos[0]) * 0.05
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY + driftY, 0.05)
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05)
  })

  return (
    <group ref={groupRef} position={initialPos}>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.15, 0.15, 1.2, 32]} />
          <meshPhysicalMaterial
            color={color}
            roughness={0.1}
            transmission={0.9} 
            thickness={0.5}
            ior={1.54}
            clearcoat={1}
            transparent={true}
            opacity={0.9}
          />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <torusGeometry args={[0.17, 0.03, 16, 32]} />
          <meshPhysicalMaterial color={color} roughness={0.1} transmission={0.8} thickness={0.5} ior={1.54} />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.2, 32]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
      </Float>
    </group>
  )
}

export default function FloatingScene() {
  return (
    // Added a fallback background color directly to the parent div
    <div className="fixed inset-0 z-0 bg-slate-950 pointer-events-none" style={{ backgroundColor: '#020617' }}>
      <Canvas shadows gl={{ antialias: true, alpha: true }} camera={{ position: [0, 0, 5], fov: 50 }}>
        
        {/* CRASH-PROOF LIGHTING SETUP (Replaces Environment) */}
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 10, 5]} intensity={2.5} color="#ffffff" castShadow />
        <pointLight position={[-5, 5, -5]} intensity={1.5} color="#38bdf8" />
        <pointLight position={[5, -5, 5]} intensity={1.0} color="#818cf8" />
        <spotLight position={[0, 5, 5]} intensity={2} angle={0.5} penumbra={1} color="#ffffff" />

        <PetPreform color="#0ea5e9" initialPos={[-1.5, 1.2, 0]} />
        <PetPreform color="#f59e0b" initialPos={[1.5, 0.8, -1]} />
        <PetPreform color="#10b981" initialPos={[-1.0, -1.2, 0.5]} />
        <PetPreform color="#ffffff" initialPos={[1.2, -1.0, 1]} />
        <PetPreform color="#0ea5e9" initialPos={[0, 2.0, -2]} />

        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  )
}