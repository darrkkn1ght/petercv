'use client';
/// <reference types="@react-three/fiber" />

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text, Environment } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';

function RotatingShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        scale={hovered ? 1.1 : 1}
      >
        <icosahedronGeometry args={[2, 0]} />
        <meshStandardMaterial
          color={hovered ? "#ff0080" : "#7928ca"}
          wireframe={true}
          emissive={hovered ? "#ff0080" : "#7928ca"}
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

export default function Scene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <pointLight position={[-10, -10, -10]} />

        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <RotatingShape />

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
