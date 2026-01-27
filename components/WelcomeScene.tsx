'use client';

import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, PerspectiveCamera, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';
import { SceneEffects } from './SceneEffects';

// Hook to check if mobile
function useIsMobile() {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);
    return isMobile;
}

// Panel configuration for broken sections
interface Panel {
    position: [number, number, number];
    size: [number, number, number];
    rotation: [number, number, number];
    depthLayer: number; // 0-2 for parallax intensity
}

function BrokenSections({ isMobile }: { isMobile: boolean }) {
    const groupRef = useRef<THREE.Group>(null!);
    const mouseX = useRef(0);
    const mouseY = useRef(0);
    const timeRef = useRef(0);

    // Generate panel configuration (memoized to prevent regeneration)
    const panels = useMemo<Panel[]>(() => {
        const panelArray: Panel[] = [];
        const gridSize = 5;
        const spacing = 2.5;

        for (let i = 0; i < 20; i++) {
            // Grid-based positioning with random offsets
            const gridX = (i % gridSize) - gridSize / 2;
            const gridY = Math.floor(i / gridSize) - 1;

            const x = gridX * spacing + (Math.random() - 0.5) * 1.5;
            const y = gridY * spacing + (Math.random() - 0.5) * 1.5;
            const z = (Math.random() - 0.5) * 10; // Depth variation

            // Varying sizes
            const width = 0.8 + Math.random() * 1.2;
            const height = 0.8 + Math.random() * 1.2;
            const depth = 0.1 + Math.random() * 0.3;

            // Random initial rotation
            const rotX = (Math.random() - 0.5) * 0.3;
            const rotY = (Math.random() - 0.5) * 0.3;
            const rotZ = (Math.random() - 0.5) * 0.3;

            // Depth layer for parallax (closer = more sensitive)
            const depthLayer = z > 2 ? 0 : z > -2 ? 1 : 2;

            panelArray.push({
                position: [x, y, z],
                size: [width, height, depth],
                rotation: [rotX, rotY, rotZ],
                depthLayer
            });
        }

        return panelArray;
    }, []);

    // Track mouse globally since canvas has pointer-events-none
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Convert to -1 to 1 range (normalized)
            mouseX.current = (e.clientX / window.innerWidth) * 2 - 1;
            mouseY.current = -(e.clientY / window.innerHeight) * 2 + 1;
        };

        if (!isMobile) {
            window.addEventListener('mousemove', handleMouseMove);
        }

        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [isMobile]);

    // Animation loop
    useFrame((state, delta) => {
        if (!groupRef.current) return;

        timeRef.current += delta;
        const time = timeRef.current;

        // Desktop: Mouse parallax
        if (!isMobile) {
            // Mouse position is now updated via event listener

            // Apply rotation based on mouse with smooth lerp
            const targetRotationY = mouseX.current * 0.3;
            const targetRotationX = -mouseY.current * 0.2;

            groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * delta * 2;
            groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x) * delta * 2;
        } else {
            // Mobile: Slow auto-rotation
            groupRef.current.rotation.y = Math.sin(time * 0.1) * 0.3;
        }

        // Subtle breathing effect
        groupRef.current.position.y = Math.sin(time * 0.5) * 0.1;
    });

    return (
        <group ref={groupRef}>
            {panels.map((panel, i) => (
                <Panel key={i} panel={panel} index={i} isMobile={isMobile} />
            ))}
        </group>
    );
}

// Individual panel component
function Panel({ panel, index, isMobile }: { panel: Panel; index: number; isMobile: boolean }) {
    const meshRef = useRef<THREE.Mesh>(null!);
    const edgesRef = useRef<THREE.LineSegments>(null!);
    const timeRef = useRef(0);

    // Idle animation per panel
    useFrame((state, delta) => {
        if (!meshRef.current) return;

        timeRef.current += delta;
        const time = timeRef.current;
        const offset = index * 0.5; // Stagger animation

        // Subtle individual rotation
        meshRef.current.rotation.x = panel.rotation[0] + Math.sin(time * 0.3 + offset) * 0.05;
        meshRef.current.rotation.y = panel.rotation[1] + Math.cos(time * 0.2 + offset) * 0.05;

        // Depth-based opacity pulsing
        const opacity = 0.4 + Math.sin(time * 0.5 + offset) * 0.2;
        if (meshRef.current.material instanceof THREE.MeshStandardMaterial) {
            meshRef.current.material.opacity = opacity;
        }
    });

    return (
        <mesh
            ref={meshRef}
            position={panel.position}
            rotation={panel.rotation}
            castShadow={!isMobile}
            receiveShadow={!isMobile}
        >
            <boxGeometry args={panel.size} />
            <meshStandardMaterial
                color="#3a3a3a"
                metalness={0.2}
                roughness={0.7}
                transparent
                opacity={0.7}
            />
            {/* White edges for definition */}
            <lineSegments ref={edgesRef}>
                <edgesGeometry args={[new THREE.BoxGeometry(...panel.size)]} />
                <lineBasicMaterial color="#ffffff" opacity={0.4} transparent linewidth={2} />
            </lineSegments>
        </mesh>
    );
}

function Lighting({ isMobile }: { isMobile: boolean }) {
    return (
        <>
            <ambientLight intensity={0.3} />
            {/* Minimal directional lights for edge definition */}
            <directionalLight
                position={[5, 5, 5]}
                intensity={0.5}
                color="#ffffff"
                castShadow={!isMobile}
            />
            <directionalLight
                position={[-5, -5, -5]}
                intensity={0.3}
                color="#ffffff"
            />
            {/* Subtle environment for reflections */}
            <Environment preset="city" />
        </>
    );
}

export default function WelcomeScene() {
    const isMobile = useIsMobile();

    return (
        <div className="absolute inset-0 z-0 bg-[#0a0a0a] overflow-hidden pointer-events-none">
            {/* 
         dpr=[1, 1.5] handles pixel ratio for sharp rendering on high-res screens without killing mobile.
         antialias: false is generally recommended when using EffectComposer to prevent double-AA, 
         but we rely on Composer's multisampling or explicit AA passes if needed. 
         Here we keep it simple for performance/look balance.
      */}
            <Canvas
                dpr={isMobile ? [1, 1.5] : [1, 1.5]} // Keep dpr reasonable
                gl={{
                    antialias: false,
                    powerPreference: "high-performance",
                    preserveDrawingBuffer: false,
                    stencil: false,
                    depth: true
                }}
                shadows={!isMobile} // Disable shadow mapping entirely on mobile
                frameloop="always" // Could change to demand if needed, but animation is key
            >
                <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />

                <Lighting isMobile={isMobile} />

                {/* Fog to blend object into background for depth */}
                <fog attach="fog" args={['#0a0a0a', 5, 20]} />

                <BrokenSections isMobile={isMobile} />

                <SceneEffects isMobile={isMobile} />
            </Canvas>
        </div>
    );
}
