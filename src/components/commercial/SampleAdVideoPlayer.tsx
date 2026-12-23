"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Play, Pause, RotateCcw, Captions, Film, Volume2, VolumeX } from "lucide-react";
import { WebGLGuard } from "@/components/three/WebGLGuard";

interface SampleAdVideoPlayerProps {
  title: string;
  domain?: string;
  primaryColor: string;
  secondaryColor: string;
  duration: string;
  hook: string;
  beats: string[];
  videoUrl?: string;
}

type AspectMode = "16:9" | "9:16" | "1:1";

const SHOT_SPECS = [
  { lens: "85mm Anamorphic · f/1.4", move: "SILHOUETTE MACRO REVEAL" },
  { lens: "35mm Cinema Prime · f/2.0", move: "ORBITAL PRODUCT SWEEP" },
  { lens: "50mm Golden Prime · f/1.8", move: "SPECULAR DETAIL PULL" },
  { lens: "24mm Wide Hero · f/2.8", move: "COMMERCIAL PACKSHOT LOCK" },
];

function TargetedAdProduct({
  domain,
  primaryColor,
  secondaryColor,
  progress,
  playing,
}: {
  domain: string;
  primaryColor: string;
  secondaryColor: string;
  progress: number;
  playing: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const waveRef = useRef<THREE.Mesh>(null);
  const bubblesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pulseRef.current) {
      const beatScale = 1 + Math.abs(Math.sin(t * 5.2)) * 0.08;
      pulseRef.current.scale.set(beatScale, beatScale, 1);
    }
    if (waveRef.current) {
      const wavePhase = (t * 0.9) % 1;
      const s = 1 + wavePhase * 0.75;
      waveRef.current.scale.set(s, s, 1);
      const mat = waveRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = (1 - wavePhase) * 0.55;
    }
    if (bubblesRef.current) {
      bubblesRef.current.rotation.y = t * 0.85;
      bubblesRef.current.position.y = Math.sin(t * 1.8) * 0.08;
    }
  });

  if (domain === "TECH") {
    // Targeted Ad Sample: Kinetix Aero Acoustic Studio Speaker / Driver Unit
    const explode = progress > 25 && progress < 70 ? 0.25 : 0;
    return (
      <group>
        {/* Anodized Matte Chassis */}
        <mesh castShadow>
          <boxGeometry args={[1.45, 1.85, 0.95]} />
          <meshPhysicalMaterial
            color="#0F172A"
            metalness={0.82}
            roughness={0.28}
            clearcoat={0.6}
          />
        </mesh>
        {/* Brushed Titanium Front Plate */}
        <mesh position={[0, 0, 0.49 + explode * 0.4]}>
          <boxGeometry args={[1.32, 1.7, 0.06]} />
          <meshPhysicalMaterial color="#334155" metalness={0.9} roughness={0.18} />
        </mesh>
        {/* Lower Acoustic Bass Woofer Cone (Pulses to Beat) */}
        <mesh ref={pulseRef} position={[0, -0.32, 0.53 + explode * 0.8]}>
          <torusGeometry args={[0.38, 0.1, 20, 48]} />
          <meshPhysicalMaterial
            color={primaryColor}
            metalness={0.85}
            roughness={0.14}
            emissive={primaryColor}
            emissiveIntensity={playing ? 0.35 : 0.1}
          />
        </mesh>
        {/* Upper Tweeter Dome */}
        <mesh position={[0, 0.44, 0.54 + explode * 0.8]}>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshPhysicalMaterial
            color={secondaryColor}
            metalness={0.95}
            roughness={0.08}
            emissive={secondaryColor}
            emissiveIntensity={0.4}
          />
        </mesh>
        {/* Expanding Soundwave Ring */}
        <mesh ref={waveRef} position={[0, -0.32, 0.65 + explode]}>
          <torusGeometry args={[0.52, 0.018, 12, 64]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.9}
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>
    );
  }

  if (domain === "FOOD_BEV") {
    // Targeted Ad Sample: Zestoria Sparkling Yuzu Beverage Can + Citrus Orbit
    return (
      <group>
        {/* Glossy Beverage Can Body */}
        <mesh castShadow>
          <cylinderGeometry args={[0.58, 0.58, 1.85, 40]} />
          <meshPhysicalMaterial
            color={primaryColor}
            metalness={0.45}
            roughness={0.12}
            clearcoat={1}
            envMapIntensity={1.8}
          />
        </mesh>
        {/* Aluminum Tapered Top & Bottom Rims */}
        <mesh position={[0, 0.96, 0]}>
          <cylinderGeometry args={[0.48, 0.58, 0.1, 36]} />
          <meshPhysicalMaterial color="#E2E8F0" metalness={0.95} roughness={0.12} />
        </mesh>
        <mesh position={[0, -0.96, 0]}>
          <cylinderGeometry args={[0.58, 0.48, 0.1, 36]} />
          <meshPhysicalMaterial color="#E2E8F0" metalness={0.95} roughness={0.12} />
        </mesh>
        {/* Orbiting Carbonation Bubbles & Citrus Slice Rings */}
        <group ref={bubblesRef}>
          <mesh position={[0.92, 0.35, 0.25]} rotation={[0.4, 0.5, 0.2]}>
            <torusGeometry args={[0.24, 0.055, 16, 36]} />
            <meshPhysicalMaterial color="#FACC15" clearcoat={1} roughness={0.1} />
          </mesh>
          <mesh position={[-0.88, -0.25, 0.35]}>
            <sphereGeometry args={[0.14, 20, 20]} />
            <meshPhysicalMaterial color={secondaryColor} clearcoat={1} roughness={0.05} />
          </mesh>
          <mesh position={[0.5, -0.65, -0.65]}>
            <sphereGeometry args={[0.11, 20, 20]} />
            <meshPhysicalMaterial color="#FFFFFF" clearcoat={1} roughness={0.05} />
          </mesh>
        </group>
      </group>
    );
  }

  if (domain === "REAL_ESTATE") {
    return (
      <group>
        <mesh position={[-0.35, 0.1, 0]}>
          <boxGeometry args={[0.72, 1.75, 0.72]} />
          <meshPhysicalMaterial color={primaryColor} metalness={0.25} roughness={0.3} clearcoat={0.7} />
        </mesh>
        <mesh position={[0.42, -0.2, 0.22]}>
          <boxGeometry args={[0.85, 1.15, 0.85]} />
          <meshPhysicalMaterial color="#F8FAFC" metalness={0.15} roughness={0.1} clearcoat={1} />
        </mesh>
        <mesh position={[0.42, 0.4, 0.22]}>
          <boxGeometry args={[0.68, 0.06, 0.68]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.75} />
        </mesh>
      </group>
    );
  }

  // Default / LUXURY / SAAS
  return (
    <group>
      <mesh castShadow>
        <octahedronGeometry args={[0.72, 0]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          metalness={0.08}
          roughness={0.04}
          clearcoat={1}
          iridescence={1}
          envMapIntensity={2.2}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.3, 0.25, 0]}>
        <torusGeometry args={[1.15, 0.14, 28, 84]} />
        <meshPhysicalMaterial
          color={primaryColor}
          metalness={0.92}
          roughness={0.12}
          clearcoat={0.9}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.45, 0.035, 16, 80]} />
        <meshPhysicalMaterial color={secondaryColor} metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function CinematicAdStage3D({
  domain,
  progress,
  primaryColor,
  secondaryColor,
  playing,
}: {
  domain: string;
  progress: number;
  primaryColor: string;
  secondaryColor: string;
  playing: boolean;
}) {
  const heroRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const p = progress / 100;
    const t = state.clock.getElapsedTime();

    const camPos = new THREE.Vector3(0, 0.2, 4.2);
    if (p < 0.25) {
      const local = p / 0.25;
      camPos.set(1.15 - local * 0.65, 0.45 - local * 0.2, 2.35 + local * 0.8);
    } else if (p < 0.55) {
      const local = (p - 0.25) / 0.3;
      const angle = -0.8 + local * 2.1;
      camPos.set(Math.sin(angle) * 3.8, 0.5 - local * 0.25, Math.cos(angle) * 3.8);
    } else if (p < 0.8) {
      const local = (p - 0.55) / 0.25;
      camPos.set(-1.3 + local * 1.3, -0.5 + local * 0.7, 3.3 + local * 0.7);
    } else {
      camPos.set(0, 0.15, 4.1);
    }

    state.camera.position.lerp(camPos, 0.12);
    state.camera.lookAt(0, 0.05, 0);

    if (heroRef.current) {
      heroRef.current.rotation.y = (playing ? t * 0.55 : p * Math.PI * 2) + p * 2.2;
      heroRef.current.position.y = Math.sin(t * 1.4) * 0.07;
    }

    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(p * Math.PI * 4) * 4.5;
      lightRef.current.position.y = Math.cos(p * Math.PI * 2) * 2.5 + 1.5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 6, 4]} intensity={2.5} color="#FFFFFF" />
      <pointLight ref={lightRef} position={[3, 2, 3]} intensity={4.0} color={primaryColor} />
      <pointLight position={[-4, -2, -2]} intensity={2.6} color={secondaryColor} />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 0.8]}>
          <Lightformer
            form="rect"
            intensity={4}
            position={[0, 5, -2]}
            scale={[12, 3, 1]}
            color="#FFFFFF"
          />
          <Lightformer
            form="circle"
            intensity={3}
            position={[-4, 1, 3]}
            scale={4}
            color={primaryColor}
          />
          <Lightformer
            form="ring"
            intensity={2.6}
            position={[4, 0, 2]}
            scale={5}
            color={secondaryColor}
          />
        </group>
      </Environment>

      <group ref={heroRef}>
        <TargetedAdProduct
          domain={domain}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          progress={progress}
          playing={playing}
        />
      </group>

      <ContactShadows
        position={[0, -1.35, 0]}
        opacity={0.45}
        scale={8}
        blur={2}
        far={3}
        color={primaryColor}
      />
      <Sparkles count={36} scale={5.5} size={2.2} speed={0.5} color={secondaryColor} />
    </>
  );
}

export function SampleAdVideoPlayer({
  title,
  domain = "TECH",
  primaryColor,
  secondaryColor,
  duration,
  hook,
  beats,
  videoUrl,
}: SampleAdVideoPlayerProps) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [aspect, setAspect] = useState<AspectMode>("16:9");
  const [captionsOn, setCaptionsOn] = useState(true);
  const [soundOn, setSoundOn] = useState(false);

  const prevBeatRef = useRef<number>(0);

  useEffect(() => {
    if (!playing || videoUrl) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.9));
    }, 80);
    return () => clearInterval(interval);
  }, [playing, videoUrl]);

  const beatIndex = Math.min(
    beats.length - 1,
    Math.floor((progress / 100) * beats.length)
  );
  const shotSpec = SHOT_SPECS[beatIndex % SHOT_SPECS.length];

  useEffect(() => {
    if (!soundOn || !playing || videoUrl) return;
    if (prevBeatRef.current !== beatIndex) {
      prevBeatRef.current = beatIndex;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(196 + beatIndex * 44, ctx.currentTime);
          gain.gain.setValueAtTime(0.04, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.35);
          setTimeout(() => ctx.close(), 450);
        }
      } catch {
        // Ignore audio context restrictions
      }
    }
  }, [beatIndex, soundOn, playing, videoUrl]);

  const aspectClass =
    aspect === "16:9"
      ? "aspect-video w-full"
      : aspect === "9:16"
      ? "aspect-[9/16] w-56 mx-auto"
      : "aspect-square w-68 mx-auto";

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div>
          <span className="font-mono-code text-[10px] uppercase tracking-widest text-orange-700 font-semibold">
            {videoUrl
              ? `Client / Studio Ad Video · ${duration}`
              : `Targeted 3D Cinema Ad · ${domain} · ${duration}`}
          </span>
          <h4 className="text-sm font-semibold text-slate-950">{title}</h4>
        </div>
        <div className="flex items-center gap-1.5">
          {(["16:9", "9:16", "1:1"] as AspectMode[]).map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => setAspect(ratio)}
              className={`rounded-lg px-2 py-1 font-mono-code text-xs transition ${
                aspect === ratio
                  ? "bg-slate-950 text-white font-semibold"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>
      </div>

      {/* Stage Area */}
      <div className="flex-1 bg-slate-100/70 p-4 sm:p-5 flex flex-col justify-center">
        <div
          className={`relative overflow-hidden rounded-xl border border-slate-300/80 shadow-md transition-all duration-300 ${aspectClass}`}
          style={{
            background: `radial-gradient(circle at 25% 20%, ${primaryColor}33, transparent 55%), linear-gradient(160deg, #0F172A 0%, #1E293B 100%)`,
          }}
        >
          {videoUrl ? (
            <video
              src={videoUrl}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <>
              <div className="absolute inset-0">
                <WebGLGuard fallback={null}>
                  <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.2, 4.2], fov: 38 }}>
                    <Suspense fallback={null}>
                      <CinematicAdStage3D
                        domain={domain}
                        progress={progress}
                        primaryColor={primaryColor}
                        secondaryColor={secondaryColor}
                        playing={playing}
                      />
                    </Suspense>
                  </Canvas>
                </WebGLGuard>
              </div>

              {/* Cinematic Telemetry HUD */}
              <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-4 bg-gradient-to-b from-black/45 via-transparent to-black/70">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-code uppercase tracking-widest text-white/95">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 border border-white/15 px-2.5 py-0.5 backdrop-blur-sm">
                    <Film className="h-3 w-3 text-amber-300" />
                    SHOT {beatIndex + 1}/{beats.length} · {shotSpec.move}
                  </span>
                  <span className="rounded-full bg-black/50 border border-white/15 px-2.5 py-0.5 backdrop-blur-sm">
                    {shotSpec.lens}
                  </span>
                </div>

                <div className="mt-auto space-y-2 text-center">
                  <h5 className="font-display text-base sm:text-lg font-bold text-white leading-snug drop-shadow-md px-2">
                    {beatIndex === 0 ? hook : beats[beatIndex]}
                  </h5>
                  {captionsOn && (
                    <div className="mx-auto max-w-md rounded-lg bg-white/95 px-3 py-1 shadow-lg">
                      <p className="text-xs font-semibold text-slate-950">
                        {beats[beatIndex]}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Scrubber & Controls (for 3D Cinema Reel) */}
        {!videoUrl && (
          <div className="mt-4 space-y-2.5">
            <div
              className="h-2 w-full cursor-pointer overflow-hidden rounded-full bg-slate-200"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.max(
                  0,
                  Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)
                );
                setProgress(pct);
              }}
            >
              <div
                className="h-full rounded-full transition-all duration-100"
                style={{ width: `${progress}%`, backgroundColor: primaryColor }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {playing ? (
                    <>
                      <Pause className="h-3.5 w-3.5" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" /> Play
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProgress(0);
                    setPlaying(true);
                  }}
                  className="rounded-lg bg-white border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50"
                  aria-label="Restart ad preview"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSoundOn((s) => !s)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                    soundOn
                      ? "bg-slate-950 text-white"
                      : "bg-white text-slate-700 border border-slate-200"
                  }`}
                >
                  {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  {soundOn ? "Audio On" : "Muted"}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setCaptionsOn((c) => !c)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  captionsOn
                    ? "bg-blue-50 text-blue-900 border border-blue-200 font-semibold"
                    : "bg-white text-slate-600 border border-slate-200"
                }`}
              >
                <Captions className="h-3.5 w-3.5" />
                Captions
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Storyboard Shot Beats */}
      <div className="border-t border-slate-200 bg-slate-50 p-4 grid gap-2 sm:grid-cols-2">
        {beats.map((beat, idx) => (
          <button
            key={beat}
            type="button"
            onClick={() => setProgress((idx / beats.length) * 100 + 2)}
            className={`text-left rounded-lg border px-3 py-2 text-xs transition ${
              beatIndex === idx && !videoUrl
                ? "border-slate-950 bg-white text-slate-950 font-semibold shadow-2xs"
                : "border-slate-200 bg-white/80 text-slate-600 hover:text-slate-900"
            }`}
          >
            <span className="font-mono-code text-[10px] text-orange-700 mr-1.5 font-semibold">
              SHOT {idx + 1}:
            </span>
            {beat}
          </button>
        ))}
      </div>
    </div>
  );
}
