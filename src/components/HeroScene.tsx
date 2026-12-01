import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface TechCoreProps {
  reducedMotion: boolean;
}

function TechCore({ reducedMotion }: TechCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;

    const targetX = state.pointer.y * 0.25;
    const targetY = state.pointer.x * 0.35;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.06);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.22,
      0.06
    );

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.35;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x -= delta * 0.28;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={reducedMotion ? 0 : 0.25} floatIntensity={reducedMotion ? 0 : 0.45}>
      <group ref={groupRef}>
        {/* Inner faceted tech core */}
        <mesh>
          <icosahedronGeometry args={[1.15, 0]} />
          <meshStandardMaterial
            color="#3b82f6"
            roughness={0.22}
            metalness={0.55}
            envMapIntensity={0.9}
          />
        </mesh>

        {/* Outer geodesic wireframe lattice */}
        <mesh>
          <icosahedronGeometry args={[1.48, 1]} />
          <meshStandardMaterial
            color="#7c3aed"
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>

        {/* Orbiting telemetry rings */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.95, 0.025, 16, 96]} />
          <meshStandardMaterial color="#2563eb" roughness={0.3} metalness={0.7} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 4, 0.6, 0]}>
          <torusGeometry args={[2.22, 0.02, 16, 96]} />
          <meshStandardMaterial color="#8b5cf6" roughness={0.3} metalness={0.7} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene({ reducedMotion }: TechCoreProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-label="Interactive 3D geometric technology core"
      role="img"
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={1.1} color="#7c3aed" />
      <pointLight position={[3, -2, -2]} intensity={0.9} color="#2563eb" />

      <TechCore reducedMotion={reducedMotion} />

      {!reducedMotion && (
        <Sparkles
          count={28}
          scale={5.2}
          size={2.2}
          speed={0.3}
          opacity={0.55}
          color="#4f46e5"
        />
      )}
    </Canvas>
  );
}
