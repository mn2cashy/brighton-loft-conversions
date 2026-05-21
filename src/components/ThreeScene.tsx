"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function BuildingGeometry({ position, scale, color, speed }: { position: [number, number, number]; scale: [number, number, number]; color: string; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * speed * 0.1;
      meshRef.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * speed) * 0.15;
    }
  });

  return (
    <Float speed={speed * 0.5} rotationIntensity={0.05} floatIntensity={0.2}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.3}
          metalness={0.6}
          distort={0.1}
          speed={1}
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  );
}

function BuildingCluster() {
  const buildings = useMemo(() => {
    const colors = ["#d97706", "#f59e0b", "#b45309", "#92400e", "#fbbf24"];
    const items: { position: [number, number, number]; scale: [number, number, number]; color: string; speed: number }[] = [];

    for (let i = 0; i < 18; i++) {
      const angle = (i / 18) * Math.PI * 2;
      const radius = 2.5 + Math.random() * 2;
      items.push({
        position: [
          Math.cos(angle) * radius,
          -1 + Math.random() * 3,
          Math.sin(angle) * radius,
        ],
        scale: [
          0.3 + Math.random() * 0.4,
          0.5 + Math.random() * 1.2,
          0.3 + Math.random() * 0.4,
        ],
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: 0.3 + Math.random() * 0.5,
      });
    }
    return items;
  }, []);

  return (
    <group>
      {buildings.map((b, i) => (
        <BuildingGeometry key={i} {...b} />
      ))}
      {/* Floating particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <mesh
          key={`particle-${i}`}
          position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 8 - 2,
          ]}
        >
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#f59e0b" />
      <directionalLight position={[-3, -2, -5]} intensity={0.3} color="#d97706" />
      <pointLight position={[0, 2, 0]} intensity={0.5} color="#fbbf24" />
      <BuildingCluster />
    </>
  );
}

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 1, 7], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
