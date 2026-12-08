"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { WebGLGuard } from "./WebGLGuard";

interface Mini3DOrnamentProps {
  variant: "web3d" | "cinemaAd" | "bundle";
  colorA: string;
  colorB: string;
}

function OrnamentMesh({
  variant,
  colorA,
  colorB,
}: Mini3DOrnamentProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y += delta * 0.65;
      ref.current.rotation.x = Math.sin(t * 0.9) * 0.22;
    }
  });

  if (variant === "cinemaAd") {
    return (
      <Float speed={2.2} floatIntensity={0.45}>
        <group ref={ref}>
          {/* Precision Anamorphic Cinema Lens Assembly */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.72, 0.85, 0.78, 32]} />
            <meshPhysicalMaterial
              color={colorA}
              metalness={0.85}
              roughness={0.14}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 0, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
            <sphereGeometry args={[0.56, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.6]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              metalness={0.05}
              roughness={0.02}
              clearcoat={1}
              iridescence={1}
              envMapIntensity={2.2}
            />
          </mesh>
          <mesh rotation={[0.4, 0.3, 0]}>
            <torusGeometry args={[1.18, 0.04, 16, 64]} />
            <meshPhysicalMaterial color={colorB} metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      </Float>
    );
  }

  if (variant === "bundle") {
    return (
      <Float speed={2.0} floatIntensity={0.45}>
        <group ref={ref}>
          <mesh>
            <torusKnotGeometry args={[0.62, 0.19, 100, 20]} />
            <meshPhysicalMaterial
              color={colorA}
              metalness={0.78}
              roughness={0.14}
              clearcoat={1}
              iridescence={0.8}
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.38, 0]} />
            <meshPhysicalMaterial color={colorB} metalness={0.85} roughness={0.12} />
          </mesh>
        </group>
      </Float>
    );
  }

  return (
    <Float speed={2.1} floatIntensity={0.45}>
      <group ref={ref}>
        <mesh>
          <icosahedronGeometry args={[0.78, 0]} />
          <meshPhysicalMaterial
            color={colorA}
            metalness={0.75}
            roughness={0.12}
            clearcoat={1}
            iridescence={0.9}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[1.18, 0.05, 16, 64]} />
          <meshPhysicalMaterial color={colorB} metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

export function Mini3DOrnament({ variant, colorA, colorB }: Mini3DOrnamentProps) {
  return (
    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-sm backdrop-blur-xs">
      <WebGLGuard
        fallback={
          <div
            className="h-full w-full rounded-2xl"
            style={{ background: `linear-gradient(135deg, ${colorA}, ${colorB})` }}
          />
        }
      >
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.2], fov: 40 }}>
          <ambientLight intensity={1.2} />
          <directionalLight position={[3, 4, 4]} intensity={2.2} color="#FFFFFF" />
          <pointLight position={[-3, -2, 3]} intensity={2.0} color={colorA} />
          <Suspense fallback={null}>
            <Environment resolution={128}>
              <Lightformer
                form="rect"
                intensity={3}
                position={[0, 4, -2]}
                scale={[8, 3, 1]}
                color="#FFFFFF"
              />
              <Lightformer
                form="circle"
                intensity={2.4}
                position={[-3, 1, 2]}
                scale={3}
                color={colorA}
              />
            </Environment>
            <OrnamentMesh variant={variant} colorA={colorA} colorB={colorB} />
          </Suspense>
        </Canvas>
      </WebGLGuard>
    </div>
  );
}
