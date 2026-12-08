"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Play, Pause, RotateCcw, Captions, Film, Volume2, VolumeX } from "lucide-react";
import { WebGLGuard } from "@/components/three/WebGLGuard";

interface SampleAdVideoPlayerProps {
  title: string;
  primaryColor: string;
  secondaryColor: string;
  duration: string;
  hook: string;
  beats: string[];
}

type AspectMode = "16:9" | "9:16" | "1:1";

const SHOT_SPECS = [
  { lens: "85mm Anamorphic · f/1.4", move: "SILHOUETTE MACRO REVEAL" },
  { lens: "35mm Cinema Prime · f/2.0", move: "ORBITAL PRODUCT SWEEP" },
  { lens: "50mm Golden Prime · f/1.8", move: "SPECULAR DETAIL PULL" },
  { lens: "24mm Wide Hero · f/2.8", move: "COMMERCIAL PACKSHOT LOCK" },
];

function CinematicAdStage3D({
  progress,
  primaryColor,
  secondaryColor,
  playing,
}: {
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

    // Choreographed 4-shot cinematic camera moves
    let camPos = new THREE.Vector3(0, 0.2, 4.2);
    if (p < 0.25) {
      // Shot 1: Tight 85mm macro pull-out
      const local = p / 0.25;
      camPos.set(1.15 - local * 0.65, 0.45 - local * 0.2, 2.25 + local * 0.8);
    } else if (p < 0.55) {
      // Shot 2: Sweeping hero orbit
      const local = (p - 0.25) / 0.3;
      const angle = -0.8 + local * 2.1;
      camPos.set(Math.sin(angle) * 3.8, 0.55 - local * 0.3, Math.cos(angle) * 3.8);
    } else if (p < 0.8) {
      // Shot 3: Low-angle dramatic hero glide
      const local = (p - 0.55) / 0.25;
      camPos.set(-1.3 + local * 1.3, -0.55 + local * 0.75, 3.3 + local * 0.7);
    } else {
      // Shot 4: Crisp centered commercial packshot
      camPos.set(0, 0.15, 4.15);
    }

    state.camera.position.lerp(camPos, 0.12);
    state.camera.lookAt(0, 0.05, 0);

    if (heroRef.current) {
      heroRef.current.rotation.y = (playing ? t * 0.55 : p * Math.PI * 2) + p * 2.4;
      heroRef.current.position.y = Math.sin(t * 1.4) * 0.08;
    }

    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(p * Math.PI * 4) * 4.5;
      lightRef.current.position.y = Math.cos(p * Math.PI * 2) * 2.5 + 1.5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[3, 6, 4]} intensity={2.4} color="#FFFFFF" />
      <pointLight ref={lightRef} position={[3, 2, 3]} intensity={4.0} color={primaryColor} />
      <pointLight position={[-4, -2, -2]} intensity={2.5} color={secondaryColor} />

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
        {/* Precision Layered Product Core */}
        <mesh castShadow>
          <cylinderGeometry args={[0.88, 0.96, 1.35, 36]} />
          <meshPhysicalMaterial
            color={primaryColor}
            metalness={0.9}
            roughness={0.12}
            clearcoat={1}
            iridescence={0.65}
            envMapIntensity={1.8}
          />
        </mesh>

        {/* Sculpted Refractive Crown */}
        <mesh position={[0, 0.88, 0]}>
          <octahedronGeometry args={[0.52, 0]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            metalness={0.08}
            roughness={0.04}
            clearcoat={1}
            iridescence={1}
            envMapIntensity={2.2}
          />
        </mesh>

        {/* Kinetic Orbital Halo */}
        <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[1.42, 0.045, 24, 96]} />
          <meshPhysicalMaterial
            color={secondaryColor}
            metalness={0.92}
            roughness={0.1}
            emissive={secondaryColor}
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>

      <ContactShadows
        position={[0, -1.35, 0]}
        opacity={0.45}
        scale={8}
        blur={2}
        far={3}
        color={primaryColor}
      />
      <Sparkles count={40} scale={5.5} size={2.2} speed={0.5} color={secondaryColor} />
    </>
  );
}

export function SampleAdVideoPlayer({
  title,
  primaryColor,
  secondaryColor,
  duration,
  hook,
  beats,
}: SampleAdVideoPlayerProps) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [aspect, setAspect] = useState<AspectMode>("16:9");
  const [captionsOn, setCaptionsOn] = useState(true);
  const [soundOn, setSoundOn] = useState(false);

  const prevBeatRef = useRef<number>(0);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.9));
    }, 80);
    return () => clearInterval(interval);
  }, [playing]);

  const beatIndex = Math.min(
    beats.length - 1,
    Math.floor((progress / 100) * beats.length)
  );
  const shotSpec = SHOT_SPECS[beatIndex % SHOT_SPECS.length];

  // Optional procedural audio transition chime on beat cut when sound is enabled
  useEffect(() => {
    if (!soundOn || !playing) return;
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
  }, [beatIndex, soundOn, playing]);

  const aspectClass =
    aspect === "16:9"
      ? "aspect-video w-full"
      : aspect === "9:16"
      ? "aspect-[9/16] w-60 mx-auto"
      : "aspect-square w-72 mx-auto";

  return (
    <div className="rounded-2xl border border-orange-200/80 bg-white shadow-lg shadow-orange-500/5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-orange-100 bg-gradient-to-r from-orange-50/80 via-white to-rose-50/80 px-4 py-3">
        <div>
          <span className="font-mono-code text-[10px] uppercase tracking-widest text-orange-700 font-semibold">
            Realistic 3D Cinematic Ad Generator · {duration}
          </span>
          <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
        </div>
        <div className="flex items-center gap-1.5">
          {(["16:9", "9:16", "1:1"] as AspectMode[]).map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => setAspect(ratio)}
              className={`rounded-lg px-2 py-1 font-mono-code text-xs transition ${
                aspect === ratio
                  ? "bg-orange-600 text-white font-semibold shadow-xs"
                  : "bg-orange-50 text-slate-700 hover:bg-orange-100"
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>
      </div>

      {/* Live WebGL Cinematic Film Viewport */}
      <div className="bg-gradient-to-br from-amber-50/70 via-rose-50/40 to-indigo-50/60 p-4 sm:p-6">
        <div
          className={`relative overflow-hidden rounded-xl border border-indigo-200/70 shadow-xl transition-all duration-300 ${aspectClass}`}
          style={{
            background: `radial-gradient(circle at 25% 20%, ${primaryColor}33, transparent 55%), radial-gradient(circle at 80% 85%, ${secondaryColor}33, transparent 55%), linear-gradient(160deg, #111827 0%, #1E1B4B 100%)`,
          }}
        >
          {/* Real-time 3D WebGL Film Camera */}
          <div className="absolute inset-0">
            <WebGLGuard fallback={null}>
              <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.2, 4.2], fov: 38 }}>
                <Suspense fallback={null}>
                  <CinematicAdStage3D
                    progress={progress}
                    primaryColor={primaryColor}
                    secondaryColor={secondaryColor}
                    playing={playing}
                  />
                </Suspense>
              </Canvas>
            </WebGLGuard>
          </div>

          {/* Cinematic Letterbox Vignette & Telemetry HUD */}
          <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-4 bg-gradient-to-b from-black/45 via-transparent to-black/65">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-code uppercase tracking-widest text-white/95">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 border border-white/15 px-2.5 py-0.5 backdrop-blur-sm">
                <Film className="h-3 w-3 text-amber-300" />
                SHOT {beatIndex + 1}/{beats.length} · {shotSpec.move}
              </span>
              <span className="rounded-full bg-black/45 border border-white/15 px-2.5 py-0.5 backdrop-blur-sm">
                {shotSpec.lens} · 24FPS
              </span>
            </div>

            <div className="mt-auto space-y-2 text-center">
              <p className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-amber-200 drop-shadow">
                Yuvanika 3D Cinema Engine
              </p>
              <h5 className="font-display text-base sm:text-xl font-bold text-white leading-snug drop-shadow-md px-2">
                {beatIndex === 0 ? hook : beats[beatIndex]}
              </h5>
              {captionsOn && (
                <div className="mx-auto max-w-md rounded-lg bg-white/95 px-3 py-1.5 shadow-lg">
                  <p className="text-xs font-semibold text-slate-950">
                    {beats[beatIndex]}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="mt-4 space-y-2.5">
          <div
            className="h-2 w-full cursor-pointer overflow-hidden rounded-full bg-orange-100"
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
                className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-orange-50 shadow-2xs"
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
                className="rounded-lg bg-white border border-slate-200 p-1.5 text-slate-700 hover:bg-orange-50"
                aria-label="Restart ad preview"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setSoundOn((s) => !s)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  soundOn
                    ? "bg-violet-100 text-violet-900 border border-violet-300 font-semibold"
                    : "bg-white text-slate-600 border border-slate-200"
                }`}
              >
                {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                {soundOn ? "Audio On" : "Audio Muted"}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCaptionsOn((c) => !c)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                captionsOn
                  ? "bg-orange-100 text-orange-900 border border-orange-300 font-semibold"
                  : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              <Captions className="h-3.5 w-3.5" />
              Dynamic Captions
            </button>
          </div>
        </div>
      </div>

      {/* Storyboard Shot Beats */}
      <div className="border-t border-orange-100 bg-slate-50/80 p-4 grid gap-2 sm:grid-cols-2">
        {beats.map((beat, idx) => (
          <button
            key={beat}
            type="button"
            onClick={() => setProgress((idx / beats.length) * 100 + 2)}
            className={`text-left rounded-lg border px-3 py-2 text-xs transition ${
              beatIndex === idx
                ? "border-orange-300 bg-orange-50 text-orange-950 font-semibold"
                : "border-slate-200 bg-white text-slate-600 hover:text-slate-900"
            }`}
          >
            <span className="font-mono-code text-[10px] text-orange-700 mr-1.5">
              SHOT {idx + 1}:
            </span>
            {beat}
          </button>
        ))}
      </div>
    </div>
  );
}
