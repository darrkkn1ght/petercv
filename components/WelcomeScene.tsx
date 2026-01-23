'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function CleanStructure() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.05;
            meshRef.current.rotation.x += delta * 0.02;
        }
    });

    return (
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
            {/* Very Subtle Background Shape */}
            <mesh ref={meshRef} scale={[3, 3, 3]}>
                <icosahedronGeometry args={[1, 2]} />
                <meshBasicMaterial
                    color="#333"
                    wireframe={true}
                    transparent
                    opacity={0.05} // Extremely subtle
                />
            </mesh>
        </Float>
    );
}

export default function WelcomeScene() {
    return (
        <div className="absolute inset-0 z-0 bg-[#0a0a0a]">
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                <CleanStructure />
            </Canvas>
        </div>
    );
}
