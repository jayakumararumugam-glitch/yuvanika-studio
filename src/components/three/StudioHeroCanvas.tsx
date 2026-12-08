"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Sparkles,
  Environment,
  Lightformer,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";
import type { DomainAestheticPreset } from "@/lib/aesthetics";
import { WebGLGuard } from "./WebGLGuard";

export type HeroCameraPreset = "hero" | "macro" | "low";
export type HeroLightingMood = "studio" | "sunset" | "neon";

interface StudioHeroCanvasProps {
  preset: DomainAestheticPreset;
  wireframeMode: boolean;
  lowPower2D: boolean;
  cameraPreset?: HeroCameraPreset;
  lightingMood?: HeroLightingMood;
}

function CameraRig({ cameraPreset }: { cameraPreset: HeroCameraPreset }) {
  const targetPos = useMemo(() => {
    switch (cameraPreset) {
      case "macro":
        return new THREE.Vector3(1.15, 0.55, 3.05);
      case "low":
        return new THREE.Vector3(-1.4, -0.75, 4.4);
      case "hero":
      default:
        return new THREE.Vector3(0, 0.25, 5.1);
    }
  }, [cameraPreset]);

  useFrame((state) => {
    state.camera.position.lerp(targetPos, 0.06);
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}

function DomainSculpture({
  preset,
  wireframeMode,
}: {
  preset: DomainAestheticPreset;
  wireframeMode: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const satelliteRef = useRef<THREE.Group>(null);

  const primary = useMemo(
    () => new THREE.Color(preset.primaryColor),
    [preset.primaryColor]
  );
  const secondary = useMemo(
    () => new THREE.Color(preset.secondaryColor),
    [preset.secondaryColor]
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * preset.rotationSpeed;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.22,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.14,
        0.05
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.35;
      ringRef.current.rotation.x = Math.PI / 2.5 + Math.sin(t * 0.7) * 0.12;
    }
    if (satelliteRef.current) {
      satelliteRef.current.rotation.y = t * 0.6;
      satelliteRef.current.rotation.z = Math.sin(t * 0.4) * 0.2;
    }
  });

  const renderCoreGeometry = () => {
    switch (preset.geometry) {
      case "crystal":
        return (
          <group>
            {/* Faceted Solitaire Gem Crown */}
            <mesh position={[0, 0.65, 0]} castShadow>
              <octahedronGeometry args={[0.72, 0]} />
              <meshPhysicalMaterial
                color="#FFFFFF"
                metalness={0.08}
                roughness={0.04}
                clearcoat={1}
                iridescence={1}
                iridescenceIOR={1.45}
                reflectivity={1}
                envMapIntensity={2.0}
                wireframe={wireframeMode}
              />
            </mesh>
            {/* Precision Beveled Luxury Band */}
            <mesh rotation={[Math.PI / 2.3, 0.2, 0]} castShadow>
              <torusGeometry args={[1.08, 0.18, 32, 96]} />
              <meshPhysicalMaterial
                color={primary}
                metalness={0.95}
                roughness={0.1}
                clearcoat={0.9}
                envMapIntensity={1.6}
                wireframe={wireframeMode}
              />
            </mesh>
            {/* Accent Secondary Halo */}
            <mesh rotation={[-Math.PI / 3, 0.4, 0]}>
              <torusGeometry args={[1.48, 0.035, 16, 80]} />
              <meshPhysicalMaterial
                color={secondary}
                metalness={0.85}
                roughness={0.15}
                wireframe={wireframeMode}
              />
            </mesh>
          </group>
        );
      case "torusCluster":
        return (
          <group>
            <mesh castShadow>
              <torusKnotGeometry args={[0.88, 0.24, 140, 28]} />
              <meshPhysicalMaterial
                color={primary}
                metalness={0.75}
                roughness={0.14}
                clearcoat={1}
                iridescence={0.65}
                envMapIntensity={1.5}
                wireframe={wireframeMode}
              />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[0.42, 1]} />
              <meshPhysicalMaterial
                color={secondary}
                emissive={secondary}
                emissiveIntensity={0.45}
                metalness={0.4}
                roughness={0.2}
                wireframe={wireframeMode}
              />
            </mesh>
          </group>
        );
      case "monolith":
        return (
          <group>
            {/* Architectural Glass & Terracotta Cantilevered Villa */}
            <mesh position={[-0.45, 0.12, 0]} castShadow>
              <boxGeometry args={[0.82, 2.0, 0.82]} />
              <meshPhysicalMaterial
                color={primary}
                metalness={0.22}
                roughness={0.28}
                clearcoat={0.6}
                wireframe={wireframeMode}
              />
            </mesh>
            <mesh position={[0.45, -0.25, 0.3]} castShadow>
              <boxGeometry args={[0.92, 1.32, 0.88]} />
              <meshPhysicalMaterial
                color="#F8FAFC"
                metalness={0.15}
                roughness={0.12}
                clearcoat={1}
                wireframe={wireframeMode}
              />
            </mesh>
            <mesh position={[0.15, 0.72, -0.35]} castShadow>
              <boxGeometry args={[1.38, 0.34, 0.78]} />
              <meshPhysicalMaterial
                color={secondary}
                metalness={0.45}
                roughness={0.22}
                wireframe={wireframeMode}
              />
            </mesh>
            {/* Illuminated Terrace Pool Deck */}
            <mesh position={[0.45, 0.44, 0.3]}>
              <boxGeometry args={[0.72, 0.06, 0.68]} />
              <meshStandardMaterial
                color="#38BDF8"
                emissive="#0EA5E9"
                emissiveIntensity={0.65}
                wireframe={wireframeMode}
              />
            </mesh>
          </group>
        );
      case "prism":
        return (
          <group>
            {/* Precision Acoustic Hardware Housing */}
            <mesh rotation={[0.25, 0.2, 0]} castShadow>
              <cylinderGeometry args={[0.98, 1.05, 1.48, 32]} />
              <meshPhysicalMaterial
                color={primary}
                metalness={0.88}
                roughness={0.18}
                clearcoat={0.85}
                envMapIntensity={1.6}
                wireframe={wireframeMode}
              />
            </mesh>
            {/* Exploded Upper Transducer Ring */}
            <mesh position={[0, 1.05, 0]} rotation={[0.25, 0.2, 0]}>
              <torusGeometry args={[0.82, 0.09, 24, 64]} />
              <meshPhysicalMaterial
                color={secondary}
                metalness={0.9}
                roughness={0.12}
                wireframe={wireframeMode}
              />
            </mesh>
            {/* Glowing Core Driver */}
            <mesh position={[0, 0.05, 0.82]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.46, 0.05, 16, 48]} />
              <meshStandardMaterial
                color="#22D3EE"
                emissive="#06B6D4"
                emissiveIntensity={0.9}
                wireframe={wireframeMode}
              />
            </mesh>
          </group>
        );
      case "ribbon":
      default:
        return (
          <group>
            <mesh castShadow>
              <torusKnotGeometry args={[0.92, 0.28, 128, 22, 2, 3]} />
              <meshPhysicalMaterial
                color={primary}
                metalness={0.25}
                roughness={0.14}
                clearcoat={1}
                iridescence={0.4}
                wireframe={wireframeMode}
              />
            </mesh>
            <mesh position={[0.95, 0.72, 0.35]}>
              <sphereGeometry args={[0.26, 28, 28]} />
              <meshPhysicalMaterial
                color={secondary}
                clearcoat={1}
                roughness={0.1}
                wireframe={wireframeMode}
              />
            </mesh>
          </group>
        );
    }
  };

  return (
    <Float speed={1.7} rotationIntensity={0.22} floatIntensity={0.48}>
      <group ref={groupRef}>
        {renderCoreGeometry()}

        <mesh ref={ringRef}>
          <torusGeometry args={[2.05, 0.022, 16, 100]} />
          <meshStandardMaterial
            color={preset.accentColor}
            emissive={preset.accentColor}
            emissiveIntensity={0.55}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* Orbiting Studio Precision Satellites */}
        <group ref={satelliteRef}>
          <mesh position={[1.9, 0.25, 0]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial
              color={secondary}
              emissive={secondary}
              emissiveIntensity={0.7}
            />
          </mesh>
          <mesh position={[-1.85, -0.3, 0.4]}>
            <octahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial
              color={primary}
              emissive={primary}
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

function TwoDFallbackVisual({ preset }: { preset: DomainAestheticPreset }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl"
      style={{
        background: `linear-gradient(135deg, #FFFFFF 0%, ${preset.surfaceTint} 60%, #F5F3FF 100%)`,
      }}
    >
      <div
        className="absolute h-64 w-64 rounded-full blur-3xl opacity-35 transition-colors duration-500"
        style={{ backgroundColor: preset.primaryColor }}
      />
      <div
        className="absolute -bottom-10 -right-10 h-52 w-52 rounded-full blur-3xl opacity-30 transition-colors duration-500"
        style={{ backgroundColor: preset.secondaryColor }}
      />
      <div className="relative flex flex-col items-center gap-3 text-center px-6">
        <div
          className="h-36 w-36 rounded-3xl border-2 rotate-12 transition-all duration-500 flex items-center justify-center shadow-xl bg-white/70 backdrop-blur-md"
          style={{
            borderColor: preset.primaryColor,
            background: `linear-gradient(135deg, ${preset.primaryColor}30, ${preset.secondaryColor}30)`,
          }}
        >
          <div
            className="h-20 w-20 rounded-2xl border-2 -rotate-12 bg-white/60"
            style={{ borderColor: preset.secondaryColor }}
          />
        </div>
        <span className="mt-2 font-mono-code text-xs uppercase tracking-widest text-slate-700 font-semibold">
          2D Performance Fallback · {preset.shortLabel} Preset
        </span>
      </div>
    </div>
  );
}

export function StudioHeroCanvas({
  preset,
  wireframeMode,
  lowPower2D,
  cameraPreset = "hero",
  lightingMood = "studio",
}: StudioHeroCanvasProps) {
  if (lowPower2D) {
    return <TwoDFallbackVisual preset={preset} />;
  }

  const moodColors =
    lightingMood === "sunset"
      ? { key: "#FDE68A", rimA: "#F97316", rimB: "#EC4899" }
      : lightingMood === "neon"
      ? { key: "#E0E7FF", rimA: "#06B6D4", rimB: "#A855F7" }
      : { key: "#FFFFFF", rimA: preset.primaryColor, rimB: preset.secondaryColor };

  return (
    <WebGLGuard fallback={<TwoDFallbackVisual preset={preset} />}>
      <div
        className="relative h-full w-full"
        style={{
          background:
            lightingMood === "sunset"
              ? "radial-gradient(circle at 25% 20%, rgba(249,115,22,0.20), transparent 55%), linear-gradient(180deg, #FFFBEB 0%, #FFE4E6 100%)"
              : lightingMood === "neon"
              ? "radial-gradient(circle at 25% 20%, rgba(168,85,247,0.22), transparent 55%), linear-gradient(180deg, #F0FDFA 0%, #EEF2FF 100%)"
              : `radial-gradient(circle at 25% 20%, ${preset.primaryColor}22, transparent 55%), radial-gradient(circle at 80% 80%, ${preset.secondaryColor}25, transparent 55%), linear-gradient(180deg, #FFFFFF 0%, #F4F7FF 100%)`,
        }}
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.25, 5.1], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <CameraRig cameraPreset={cameraPreset} />
          <ambientLight intensity={1.1} />
          <directionalLight position={[4, 5, 5]} intensity={2.2} color={moodColors.key} />
          <pointLight position={[-4, -2, 3]} intensity={2.6} color={moodColors.rimA} />
          <pointLight position={[4, -2, -2]} intensity={2.0} color={moodColors.rimB} />

          <Suspense fallback={null}>
            {/* Offline procedural studio HDRI reflections via Lightformers */}
            <Environment resolution={256}>
              <group rotation={[-Math.PI / 3, 0, 1]}>
                <Lightformer
                  form="rect"
                  intensity={3}
                  position={[0, 5, -2]}
                  scale={[10, 4, 1]}
                  color={moodColors.key}
                />
                <Lightformer
                  form="circle"
                  intensity={2.4}
                  position={[-5, 2, 3]}
                  scale={4}
                  color={moodColors.rimA}
                />
                <Lightformer
                  form="ring"
                  intensity={2.2}
                  position={[5, -1, 2]}
                  scale={5}
                  color={moodColors.rimB}
                />
              </group>
            </Environment>

            <DomainSculpture preset={preset} wireframeMode={wireframeMode} />
            <ContactShadows
              position={[0, -1.75, 0]}
              opacity={0.32}
              scale={8}
              blur={2.4}
              far={4}
              color={preset.primaryColor}
            />
            <Sparkles
              count={36}
              scale={6}
              size={2.1}
              speed={0.45}
              color={moodColors.rimA}
            />
          </Suspense>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            maxPolarAngle={Math.PI / 1.45}
            minPolarAngle={Math.PI / 3.4}
          />
        </Canvas>
      </div>
    </WebGLGuard>
  );
}
