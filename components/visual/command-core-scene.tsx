"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import type { Mesh } from "three";

function CoreOrb() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15;
    ref.current.rotation.y = state.clock.elapsedTime * 0.22;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={ref} scale={1.35}>
        <icosahedronGeometry args={[1, 2]} />
        <MeshDistortMaterial
          color="#22d3ee"
          emissive="#0891b2"
          emissiveIntensity={0.6}
          roughness={0.15}
          metalness={0.85}
          distort={0.28}
          speed={1.8}
        />
      </mesh>
    </Float>
  );
}

function InnerRing() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.35;
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 2.2, 0, 0]}>
      <torusGeometry args={[1.85, 0.02, 16, 120]} />
      <meshBasicMaterial color="#d4a853" transparent opacity={0.55} />
    </mesh>
  );
}

function OuterRing() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = -state.clock.elapsedTime * 0.18;
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 3.1, 0.4, 0]}>
      <torusGeometry args={[2.45, 0.012, 12, 160]} />
      <meshBasicMaterial color="#22d3ee" transparent opacity={0.25} />
    </mesh>
  );
}

export function CommandCoreScene({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[4, 4, 4]} intensity={1.2} color="#22d3ee" />
        <pointLight position={[-3, -2, 2]} intensity={0.6} color="#d4a853" />
        <Stars radius={40} depth={30} count={1200} factor={2.5} saturation={0} fade speed={0.4} />
        <CoreOrb />
        <InnerRing />
        <OuterRing />
      </Canvas>
    </div>
  );
}
