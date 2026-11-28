import React, { Suspense, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';
import { Sparkles, RotateCcw, Eye, Sun, Layers } from 'lucide-react';

const MODEL_PATH = `${import.meta.env.BASE_URL}models/miss-minutes.glb`;

function CharacterModel({ waving, wireframe }: { waving: boolean; wireframe: boolean }) {
  const { scene } = useGLTF(MODEL_PATH);
  const groupRef = useRef<THREE.Group>(null);

  // Traverse materials to support wireframe toggle
  React.useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => (m.wireframe = wireframe));
        } else if (mesh.material) {
          mesh.material.wireframe = wireframe;
        }
      }
    });
  }, [scene, wireframe]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    if (waving) {
      groupRef.current.rotation.y = Math.sin(t * 2) * 0.2;
      groupRef.current.position.y = Math.sin(t * 4) * 0.08 - 0.5;
    } else {
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.04 - 0.5;
    }
  });

  return (
    <group ref={groupRef} scale={1.8}>
      <primitive object={scene} />
    </group>
  );
}

export function ThreeDCharacterPreview() {
  const [waving, setWaving] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [lighting, setLighting] = useState<'warm' | 'studio' | 'tva'>('tva');

  return (
    <div className="relative w-full h-[85vh] bg-gradient-to-b from-[#0d0f14] via-[#141822] to-[#0d0f14] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Top Telemetry & Controls */}
      <div className="absolute top-6 z-20 flex flex-wrap items-center justify-center gap-3 px-4">
        <div className="px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur border border-white/10 text-xs font-mono text-[#f8c51f] flex items-center gap-2 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-[#f78701] animate-ping" />
          <span>THREE.JS WEBGL ENGINE · GLTF 2.0 RIG</span>
        </div>

        <button
          onClick={() => setWaving(!waving)}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition active:scale-95 flex items-center gap-1.5 shadow-md ${
            waving
              ? 'bg-[#f78701] text-white border-[#f78701]'
              : 'bg-black/40 text-[#c4b89f] border-white/10 hover:bg-white/10'
          }`}
        >
          <Sparkles size={14} />
          <span>{waving ? 'Stop Waving' : 'Wave & Hop'}</span>
        </button>

        <button
          onClick={() => setWireframe(!wireframe)}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition active:scale-95 flex items-center gap-1.5 shadow-md ${
            wireframe
              ? 'bg-[#0093a5] text-white border-[#0093a5]'
              : 'bg-black/40 text-[#c4b89f] border-white/10 hover:bg-white/10'
          }`}
        >
          <Layers size={14} />
          <span>Wireframe: {wireframe ? 'ON' : 'OFF'}</span>
        </button>

        <button
          onClick={() => setLighting(lighting === 'tva' ? 'warm' : lighting === 'warm' ? 'studio' : 'tva')}
          className="px-3 py-1.5 rounded-xl bg-black/40 hover:bg-white/10 text-[#c4b89f] text-xs font-mono border border-white/10 transition active:scale-95 flex items-center gap-1.5 shadow-md"
        >
          <Sun size={14} />
          <span>Lighting: {lighting.toUpperCase()}</span>
        </button>
      </div>

      {/* Canvas Viewport */}
      <div className="w-full h-full cursor-grab active:cursor-grabbing">
        <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }}>
          <ambientLight intensity={lighting === 'warm' ? 1.4 : lighting === 'studio' ? 1.8 : 0.8} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={lighting === 'warm' ? 2.2 : 1.5}
            color={lighting === 'tva' ? '#f78701' : '#ffffff'}
          />
          <pointLight position={[-4, -2, -2]} intensity={0.8} color="#0093a5" />
          
          <Suspense fallback={null}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
              <CharacterModel waving={waving} wireframe={wireframe} />
            </Float>
            <Environment preset="city" />
          </Suspense>

          <OrbitControls
            enablePan={false}
            minDistance={1.8}
            maxDistance={5.5}
            maxPolarAngle={Math.PI / 1.7}
            minPolarAngle={Math.PI / 3}
          />
        </Canvas>
      </div>

      {/* Bottom Hint */}
      <div className="absolute bottom-6 z-20 pointer-events-none text-center">
        <p className="text-xs font-mono text-[#8b949e] bg-black/40 backdrop-blur px-4 py-1.5 rounded-full border border-white/5">
          Left-click & drag to orbit · Scroll to zoom · Model loaded from <code className="text-[#f8c51f]">public/models/miss-minutes.glb</code>
        </p>
      </div>
    </div>
  );
}

useGLTF.preload(MODEL_PATH);
