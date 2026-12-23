"use client";

import { useState, useRef, Suspense, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  Environment,
  Lightformer,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";
import { Layers, Camera } from "lucide-react";
import { WebGLGuard } from "./WebGLGuard";

interface HotspotItem {
  label: string;
  detail: string;
}

interface Sample3DConfiguratorProps {
  shape: string;
  primaryColor: string;
  secondaryColor: string;
  hotspots?: HotspotItem[];
  title: string;
}

const FINISH_PRESETS = [
  { id: "signature", label: "Signature", color: null, metalness: 0.85, roughness: 0.14 },
  { id: "obsidian", label: "Iridescent Slate", color: "#334155", metalness: 0.72, roughness: 0.24 },
  { id: "gold", label: "18K Champagne", color: "#D97706", metalness: 0.94, roughness: 0.11 },
  { id: "cyan", label: "Anodized Cyan", color: "#0891B2", metalness: 0.86, roughness: 0.16 },
];

type CamView = "overview" | "macro" | "angle";

function ConfiguratorCamera({ view }: { view: CamView }) {
  const target =
    view === "macro"
      ? new THREE.Vector3(0.95, 0.45, 2.75)
      : view === "angle"
      ? new THREE.Vector3(-2.4, 1.3, 3.2)
      : new THREE.Vector3(0, 0.3, 4.3);

  useFrame((state) => {
    state.camera.position.lerp(target, 0.07);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function ConfiguratorMesh({
  shape,
  color,
  secondaryColor,
  metalness,
  roughness,
  exploded,
  hotspotCount,
  hotspotRefs,
}: {
  shape: string;
  color: string;
  secondaryColor: string;
  metalness: number;
  roughness: number;
  exploded: boolean;
  hotspotCount: number;
  hotspotRefs: MutableRefObject<(HTMLButtonElement | null)[]>;
}) {
  const ref = useRef<THREE.Group>(null);
  const projVec = useRef(new THREE.Vector3());
  const offset = exploded ? 0.42 : 0;

  const positions: [number, number, number][] = [
    [1.1, 0.75 + offset * 0.6, 0.3],
    [-1.1, -0.25, 0.5],
    [0.2, -0.95 - offset * 0.4, -0.4],
  ];

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.28;
    ref.current.updateWorldMatrix(true, false);

    const count = Math.min(hotspotCount, positions.length);
    for (let i = 0; i < count; i++) {
      const btn = hotspotRefs.current[i];
      if (!btn) continue;

      const [px, py, pz] = positions[i];
      projVec.current.set(px, py, pz);
      ref.current.localToWorld(projVec.current);
      projVec.current.project(state.camera);

      const inView = projVec.current.z >= -1 && projVec.current.z <= 1;
      const x = (projVec.current.x * 0.5 + 0.5) * state.size.width;
      const y = (-projVec.current.y * 0.5 + 0.5) * state.size.height;

      btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      btn.style.opacity = inView ? "1" : "0";
      btn.style.pointerEvents = inView ? "auto" : "none";
    }
  });

  return (
    <Float speed={1.5} floatIntensity={0.32}>
      <group ref={ref}>
        {shape === "monolith" ? (
          <group>
            <mesh position={[-0.35 - offset * 0.5, 0.1, 0]}>
              <boxGeometry args={[0.72, 1.75, 0.72]} />
              <meshPhysicalMaterial
                color={color}
                metalness={metalness * 0.4}
                roughness={roughness + 0.08}
                clearcoat={0.7}
              />
            </mesh>
            <mesh position={[0.42 + offset * 0.5, -0.15, 0.22]}>
              <boxGeometry args={[0.78, 1.25, 0.78]} />
              <meshPhysicalMaterial
                color="#F8FAFC"
                metalness={0.2}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0.05, 0.85 + offset, -0.15]}>
              <boxGeometry args={[1.35, 0.24, 0.82]} />
              <meshPhysicalMaterial color={secondaryColor} metalness={0.5} roughness={0.2} />
            </mesh>
          </group>
        ) : shape === "prism" ? (
          <group>
            <mesh rotation={[0.35, 0.2, 0.1]}>
              <cylinderGeometry args={[0.92, 0.98, 1.4, 32]} />
              <meshPhysicalMaterial
                color={color}
                metalness={metalness}
                roughness={roughness}
                clearcoat={0.9}
              />
            </mesh>
            <mesh position={[0, 0.9 + offset, 0]} rotation={[0.35, 0.2, 0.1]}>
              <torusGeometry args={[0.78, 0.09, 24, 64]} />
              <meshPhysicalMaterial color={secondaryColor} metalness={0.9} roughness={0.12} />
            </mesh>
            <mesh position={[0, -0.85 - offset, 0]} rotation={[0.35, 0.2, 0.1]}>
              <cylinderGeometry args={[0.85, 0.85, 0.16, 32]} />
              <meshPhysicalMaterial color="#1E293B" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        ) : (
          <group>
            <mesh position={[0, 0.55 + offset, 0]}>
              <octahedronGeometry args={[0.62, 0]} />
              <meshPhysicalMaterial
                color="#FFFFFF"
                metalness={0.1}
                roughness={0.04}
                clearcoat={1}
                iridescence={1}
                envMapIntensity={2}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2.2, 0.15, 0]}>
              <torusGeometry args={[1.05, 0.18, 32, 96]} />
              <meshPhysicalMaterial
                color={color}
                metalness={metalness}
                roughness={roughness}
                clearcoat={0.9}
              />
            </mesh>
            <mesh position={[0, -0.35 - offset * 0.6, 0]} rotation={[Math.PI / 2.2, -0.2, 0]}>
              <torusGeometry args={[1.38, 0.035, 16, 80]} />
              <meshPhysicalMaterial color={secondaryColor} metalness={0.85} roughness={0.15} />
            </mesh>
          </group>
        )}
      </group>
    </Float>
  );
}

export function Sample3DConfigurator({
  shape,
  primaryColor,
  secondaryColor,
  hotspots = [
    { label: "PBR Material Finish", detail: "Physically based micro-surface specular shading" },
    { label: "Commercial Hotspots", detail: "Interactive pin callouts tied to buyer specs" },
    { label: "Instant Checkout Sync", detail: "Selected variant propagates directly to cart" },
  ],
  title,
}: Sample3DConfiguratorProps) {
  const [finishIdx, setFinishIdx] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(0);
  const [exploded, setExploded] = useState(false);
  const [camView, setCamView] = useState<CamView>("overview");
  const hotspotRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedFinish = FINISH_PRESETS[finishIdx];
  const activeColor = selectedFinish.color ?? primaryColor;

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div>
            <span className="font-mono-code text-[10px] uppercase tracking-widest text-blue-700 font-semibold">
              3D Website Sample · Drag, Explode &amp; Inspect
            </span>
            <h4 className="text-sm font-semibold text-slate-950">{title}</h4>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {FINISH_PRESETS.map((finish, idx) => (
              <button
                key={finish.id}
                type="button"
                onClick={() => setFinishIdx(idx)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  finishIdx === idx
                    ? "bg-slate-950 text-white"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {finish.label}
              </button>
            ))}
          </div>
        </div>

        {/* Camera & Exploded Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-white px-4 py-2 text-[11px]">
          <div className="flex items-center gap-1.5">
            <Camera className="h-3.5 w-3.5 text-blue-600" />
            {(["overview", "macro", "angle"] as CamView[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setCamView(v)}
                className={`rounded-md px-2 py-0.5 font-mono-code uppercase transition ${
                  camView === v
                    ? "bg-slate-950 text-white font-semibold"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setExploded((e) => !e)}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 font-semibold transition ${
              exploded
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Layers className="h-3 w-3" />
            {exploded ? "Assembled View" : "Explode Parts"}
          </button>
        </div>
      </div>

      <div
        className="relative flex-1 min-h-[290px] w-full"
        style={{
          background: `radial-gradient(circle at 30% 25%, ${activeColor}1A, transparent 55%), linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%)`,
        }}
      >
        <WebGLGuard
          fallback={
            <div className="flex h-full items-center justify-center text-sm text-slate-600">
              3D Preview Fallback Active ({selectedFinish.label})
            </div>
          }
        >
          <>
            <Canvas dpr={[1, 2]} camera={{ position: [0, 0.3, 4.3], fov: 42 }}>
              <ConfiguratorCamera view={camView} />
              <ambientLight intensity={1.15} />
              <directionalLight position={[4, 5, 4]} intensity={2.2} color="#FFFFFF" />
              <pointLight position={[-4, -2, 3]} intensity={2.4} color={activeColor} />
              <pointLight position={[3, -3, -2]} intensity={1.6} color={secondaryColor} />
              <Suspense fallback={null}>
                <Environment resolution={256}>
                  <group rotation={[-Math.PI / 3, 0, 1]}>
                    <Lightformer
                      form="rect"
                      intensity={3}
                      position={[0, 5, -2]}
                      scale={[10, 4, 1]}
                      color="#FFFFFF"
                    />
                    <Lightformer
                      form="circle"
                      intensity={2.2}
                      position={[-4, 2, 3]}
                      scale={4}
                      color={activeColor}
                    />
                    <Lightformer
                      form="ring"
                      intensity={2}
                      position={[4, -1, 2]}
                      scale={4}
                      color={secondaryColor}
                    />
                  </group>
                </Environment>
              </Suspense>

              <ConfiguratorMesh
                shape={shape}
                color={activeColor}
                secondaryColor={secondaryColor}
                metalness={selectedFinish.metalness}
                roughness={selectedFinish.roughness}
                exploded={exploded}
                hotspotCount={hotspots.length}
                hotspotRefs={hotspotRefs}
              />
              <ContactShadows
                position={[0, -1.55, 0]}
                opacity={0.3}
                scale={7}
                blur={2.4}
                far={4}
                color={activeColor}
              />
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>

            {/* Projected 3D hotspot overlay rendered in the main React tree */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {hotspots.slice(0, 3).map((spot, idx) => (
                <button
                  key={spot.label}
                  ref={(el) => {
                    hotspotRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveHotspot(idx)}
                  style={{ opacity: 0, pointerEvents: "none" }}
                  className={`absolute top-0 left-0 flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors shadow-lg ${
                    activeHotspot === idx
                      ? "border-white bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white"
                      : "border-indigo-300 bg-white text-indigo-950 hover:border-violet-400"
                  }`}
                  title={spot.label}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </>
        </WebGLGuard>
      </div>

      {/* Hotspot Commercial Copy Bar */}
      <div className="border-t border-indigo-100 bg-slate-50/80 p-4">
        <div className="flex flex-wrap gap-2 mb-2.5">
          {hotspots.map((spot, idx) => (
            <button
              key={spot.label}
              type="button"
              onClick={() => setActiveHotspot(idx)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                activeHotspot === idx
                  ? "bg-violet-100 text-violet-900 border border-violet-300 font-semibold"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
              }`}
            >
              {idx + 1}. {spot.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          <span className="font-semibold text-slate-900">
            {hotspots[activeHotspot]?.label}:
          </span>{" "}
          {hotspots[activeHotspot]?.detail}
        </p>
      </div>
    </div>
  );
}
