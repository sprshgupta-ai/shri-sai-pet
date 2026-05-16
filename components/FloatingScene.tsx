'use main'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, MeshDistortionMaterial, Float } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

// Individual Floating Product Item Component
function FloatingProduct({ position, color, type }: { position: [number, number, number]; color: string; type: 'oil' | 'pesticide' }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.getElapsedTime()
    
    // Antigravity drift simulation
    meshRef.current.position.y += Math.sin(time + position[0]) * 0.003
    meshRef.current.position.x += Math.cos(time + position[1]) * 0.002
    
    // Slow passive rotation
    meshRef.current.rotation.x = time * 0.1 + position[0]
    meshRef.current.rotation.y = time * 0.15 + position[1]
  })

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      {type === 'oil' ? (
        // Representing an industrial oil container profile
        <cylinderGeometry args={[0.6, 0.7, 1.8, 16]} />
      ) : (
        // Representing a wide-neck pesticide container profile
        <cylinderGeometry args={[0.5, 0.5, 1.4, 32]} />
      )}
      <MeshDistortionMaterial
        color={color}
        roughness={0.1}
        metalness={0.2}
        clearcoat={1.0}
        clearcoatRoughness={0.1}
        distort={0.15}
        speed={1.5}
      />
    </mesh>
  )
}

// Main Canvas Scene
export default function FloatingScene() {
  return (
    <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} shadows>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#3b82f6" />
        
        {/* Suspended packaging landscape */}
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <FloatingProduct position={[-1.8, 1.2, 0]} color="#0284c7" type="pesticide" />
          <FloatingProduct position={[1.5, 0.8, -1]} color="#f59e0b" type="oil" />
          <FloatingProduct position={[-1.2, -1.4, 1]} color="#f59e0b" type="oil" />
          <FloatingProduct position={[1.8, -1.0, 0]} color="#0284c7" type="pesticide" />
        </Float>

        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />
      </Canvas>
    </div>
  )
}