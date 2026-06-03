"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import type { Mesh } from "three";

const NODE_POSITIONS: [number, number, number][] = [
  [0, 0, 0],
  [0.9, 0.5, 0.3],
  [-0.85, 0.4, -0.2],
  [0.4, -0.7, 0.5],
  [-0.5, -0.6, -0.4],
  [1.1, -0.2, -0.6],
  [-1.0, 0.1, 0.5],
  [0.2, 0.85, -0.5],
  [-0.3, -0.9, 0.2],
  [0.7, 0.75, 0.1],
  [-0.75, -0.35, -0.7],
  [0.55, -0.45, 0.75],
  [-0.6, 0.65, 0.35],
  [0, 0.35, 0.95],
  [-0.95, -0.75, 0.15],
];

function buildEdges(): [number, number][] {
  const edges: [number, number][] = [];
  for (let i = 0; i < NODE_POSITIONS.length; i++) {
    for (let j = i + 1; j < NODE_POSITIONS.length; j++) {
      const a = new THREE.Vector3(...NODE_POSITIONS[i]);
      const b = new THREE.Vector3(...NODE_POSITIONS[j]);
      if (a.distanceTo(b) < 1.35) edges.push([i, j]);
    }
  }
  return edges;
}

function SynapseLines() {
  const edges = useMemo(() => buildEdges(), []);
  const geometry = useMemo(() => {
    const positions: number[] = [];
    for (const [i, j] of edges) {
      const a = NODE_POSITIONS[i];
      const b = NODE_POSITIONS[j];
      positions.push(...a, ...b);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [edges]);

  const matRef = useRef<THREE.LineBasicMaterial>(null);
  useFrame((state) => {
    if (matRef.current) {
      matRef.current.opacity = 0.2 + Math.sin(state.clock.elapsedTime * 1.2) * 0.08;
    }
  });

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial ref={matRef} color="#9aa3ad" transparent opacity={0.28} linewidth={1} />
    </lineSegments>
  );
}

function NeuronNode({
  position,
  scale,
  color,
  delay,
}: {
  position: [number, number, number];
  scale: number;
  color: string;
  delay: number;
}) {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2 + delay) * 0.06;
    ref.current.scale.setScalar(scale * pulse);
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.65}
        roughness={0.35}
        metalness={0.45}
      />
    </mesh>
  );
}

function BrainCore() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.1;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.08;
  });

  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.35}>
      <mesh ref={ref} scale={1.15}>
        <sphereGeometry args={[0.72, 64, 64]} />
        <MeshDistortMaterial
          color="#3d4249"
          emissive="#b8a070"
          emissiveIntensity={0.22}
          roughness={0.4}
          metalness={0.55}
          distort={0.32}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function NeuralCluster() {
  return (
    <group>
      <BrainCore />
      <SynapseLines />
      {NODE_POSITIONS.map((pos, i) =>
        i === 0 ? null : (
          <NeuronNode
            key={i}
            position={pos}
            scale={0.85 + (i % 3) * 0.15}
            color={i % 2 === 0 ? "#d4c4a0" : "#9aa3ad"}
            delay={i * 0.4}
          />
        ),
      )}
    </group>
  );
}

export function NeuralBrainScene({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[3, 2, 4]} intensity={1.1} color="#ebeae6" />
        <pointLight position={[-4, -1, 2]} intensity={0.7} color="#b8a070" />
        <pointLight position={[0, -3, 1]} intensity={0.4} color="#7a8f94" />
        <NeuralCluster />
      </Canvas>
    </div>
  );
}
