import React, { useState } from 'react';
import { Palette, Type, Layers, Box, Check, Copy, Download, ExternalLink, Sparkles } from 'lucide-react';

interface ColorSwatch {
  name: string;
  role: string;
  hex: string;
  category: 'wada' | 'tva';
  textDark?: boolean;
}

const colorSwatches: ColorSwatch[] = [
  // Wada Sanzo Classic Palette
  { name: 'Pure Washi Paper', role: 'Desktop Base / Crisp Highlights', hex: '#fffdf8', category: 'wada', textDark: true },
  { name: 'Warm Washi Sand', role: 'Paper Tone Canvas / Neutral Surface', hex: '#f5f0e5', category: 'wada', textDark: true },
  { name: 'Sumi Ink', role: 'Terminal Dark Base / Crisp Type', hex: '#111314', category: 'wada' },
  { name: 'Prussian Deep Navy', role: 'Cockpit Slate / Navigation Anchors', hex: '#12354e', category: 'wada' },
  { name: 'Vermilion Persimmon', role: 'Miss Minutes Mascot / Active Halo', hex: '#d96629', category: 'wada' },
  { name: 'Cerulean Teal', role: 'Data Streams / System Bridge', hex: '#0093a5', category: 'wada' },
  { name: 'Matcha Pine', role: 'Healthy Services / Approve Action', hex: '#437742', category: 'wada' },
  { name: 'Crimson Lacquer', role: 'Security Gates / Strict Abort', hex: '#ab2439', category: 'wada' },

  // TVA Admin Spec
  { name: 'Obsidian Slate', role: 'Primary Dark Canvas Background', hex: '#0d0f14', category: 'tva' },
  { name: 'TVA Console Panel', role: 'Cards / Sidebar Surface Elevation', hex: '#141822', category: 'tva' },
  { name: 'Surface Elevation', role: 'Message Blocks / Active Drawers', hex: '#1b212f', category: 'tva' },
  { name: 'Warm Phosphor Dial', role: 'CRT Indicators / High Priority', hex: '#f8c51f', category: 'tva', textDark: true },
  { name: 'Sacred Timeline Green', role: 'Synchronized State Indicator', hex: '#3dd68c', category: 'tva', textDark: true },
];

const figmaVectors = [
  { name: 'Happy (Southern Smile)', file: 'miss-minutes-happy.svg', desc: 'Default cheerful companion expression with rosy cheeks and eyes' },
  { name: 'Wink (Playful Interaction)', file: 'miss-minutes-wink.svg', desc: 'Playful winking expression for completed actions' },
  { name: 'Think (Quizzical Reasoner)', file: 'miss-minutes-think.svg', desc: 'Raised eyebrow inquisitiveness for reasoning cycles' },
  { name: 'Alert (Timeline Notice)', file: 'miss-minutes-alert.svg', desc: 'Gasp expression for critical notifications and trust gates' },
  { name: 'Full Body (Rigged Mascot)', file: 'miss-minutes-fullbody.svg', desc: 'Complete character with noodle arms, white gloves & yellow boots' },
  { name: 'Clockface Canvas (Blank)', file: 'miss-minutes-clockface.svg', desc: 'Master clockface for custom rigging and animations' },
  { name: 'Official Badge (TVA Seal)', file: 'miss-minutes-official-badge.svg', desc: 'Compact TVA seal icon badge for hardware and headers' },
];

export function DesignSystemShowcase() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [selectedVector, setSelectedVector] = useState(figmaVectors[0]);

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 text-[#f9fce8] space-y-16">
      
      {/* Hero Header */}
      <div className="border-b border-white/10 pb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-[#f8c51f] mb-3">
          <Sparkles size={16} />
          <span>SPEC-DRIVEN DESIGN SYSTEM · TASTE DIRECTIVES APPLIED</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Miss Minutes Design Language
        </h1>
        <p className="mt-4 text-base text-[#c4b89f] max-w-3xl leading-relaxed">
          The official design system powering the Miss Minutes Desktop Workspace and Mobile Client. Blending
          a 1960s Time Variance Authority (TVA) administrative aesthetic with Sanzo Wada's classic Japanese color harmonies.
        </p>
      </div>

      {/* 1. Wada Sanzo & TVA Color Palette */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#f78701]/20 text-[#f78701]">
            <Palette size={20} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Color Playbook: Wada Sanzo Classic + TVA CRT</h2>
            <p className="text-sm text-[#8b949e]">Click any swatch to copy its hex value.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {colorSwatches.map((c) => (
            <div
              key={c.hex}
              onClick={() => copyToClipboard(c.hex)}
              className="group cursor-pointer rounded-2xl bg-[#141822] border border-white/5 p-4 hover:border-white/20 transition shadow-lg flex flex-col justify-between h-40 relative overflow-hidden"
            >
              <div
                className="w-full h-16 rounded-xl border border-white/10 shadow-inner flex items-center justify-end p-2 transition group-hover:scale-[1.02]"
                style={{ backgroundColor: c.hex }}
              >
                <div className={`p-1.5 rounded-lg backdrop-blur bg-black/40 text-white ${copiedHex === c.hex ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition`}>
                  {copiedHex === c.hex ? <Check size={14} className="text-[#3dd68c]" /> : <Copy size={14} />}
                </div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-[#f9fce8]">{c.name}</span>
                  <code className="text-xs font-mono text-[#f8c51f]">{c.hex}</code>
                </div>
                <div className="text-[11px] text-[#8b949e] truncate mt-0.5">{c.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Interactive Figma Character Pack Gallery */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#0093a5]/20 text-[#0093a5]">
            <Box size={20} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Figma Vector Assets & Expressions</h2>
            <p className="text-sm text-[#8b949e]">
              Curated 100% scalable SVG vectors structured with named layer groups for Figma UI/UX design.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Vector Selector List */}
          <div className="space-y-2 lg:col-span-1">
            {figmaVectors.map((v) => (
              <button
                key={v.file}
                onClick={() => setSelectedVector(v)}
                className={`w-full text-left p-3.5 rounded-xl border transition flex items-center justify-between ${
                  selectedVector.file === v.file
                    ? 'bg-[#1b212f] border-[#f78701] text-white shadow-md'
                    : 'bg-[#141822] border-white/5 text-[#c4b89f] hover:bg-[#1b212f]/60'
                }`}
              >
                <div>
                  <div className="text-xs font-semibold">{v.name}</div>
                  <div className="text-[10px] text-[#8b949e] font-mono mt-0.5">{v.file}</div>
                </div>
                <span className="text-xs font-mono text-[#f8c51f]">VIEW →</span>
              </button>
            ))}
          </div>

          {/* Live Vector Preview Canvas */}
          <div className="lg:col-span-2 rounded-3xl bg-[#141822] border border-white/10 p-8 flex flex-col items-center justify-center min-h-[380px] relative shadow-2xl overflow-hidden">
            <div className="absolute top-4 left-4 text-xs font-mono text-[#8b949e]">
              SOURCE: <code className="text-[#f8c51f]">figma-pack/vector-svgs/{selectedVector.file}</code>
            </div>

            <div className="w-56 h-56 flex items-center justify-center p-4 bg-[#0d0f14]/60 rounded-2xl border border-white/5 shadow-inner">
              <img
                src={`${import.meta.env.BASE_URL}figma-svgs/${selectedVector.file}`}
                alt={selectedVector.name}
                className="max-w-full max-h-full object-contain filter drop-shadow-[0_10px_20px_rgba(247,135,1,0.2)]"
              />
            </div>

            <div className="mt-6 text-center max-w-md">
              <h3 className="font-bold text-base text-white">{selectedVector.name}</h3>
              <p className="text-xs text-[#c4b89f] mt-1">{selectedVector.desc}</p>
            </div>

            <div className="mt-5 flex gap-3">
              <a
                href={`${import.meta.env.BASE_URL}figma-svgs/${selectedVector.file}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono text-[#f9fce8] border border-white/10 flex items-center gap-1.5 transition active:scale-95"
              >
                <ExternalLink size={14} />
                <span>Open Raw SVG</span>
              </a>
              <a
                href={`${import.meta.env.BASE_URL}figma-svgs/${selectedVector.file}`}
                download={selectedVector.file}
                className="px-4 py-2 rounded-xl bg-[#f78701] hover:bg-[#d94f0c] text-xs font-mono text-white flex items-center gap-1.5 transition active:scale-95 shadow-md"
              >
                <Download size={14} />
                <span>Download SVG</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Typography Hierarchy */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#437742]/20 text-[#3dd68c]">
            <Type size={20} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Typography Hierarchy</h2>
            <p className="text-sm text-[#8b949e]">Space Grotesk (Headings) · Manrope (Interface) · DM Mono (System)</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-[#141822] border border-white/5 space-y-2">
            <span className="text-[10px] uppercase font-mono text-[#f8c51f]">Heading Display · Space Grotesk 800</span>
            <div className="text-3xl font-extrabold text-white tracking-tight">FOR ALL TIME. ALWAYS.</div>
          </div>

          <div className="p-6 rounded-2xl bg-[#141822] border border-white/5 space-y-2">
            <span className="text-[10px] uppercase font-mono text-[#0093a5]">Interface Body · Manrope 500</span>
            <div className="text-sm text-[#c4b89f] leading-relaxed">
              Every timeline branch is monitored with precision. The companion engine coordinates desktop pointing arcs, zero-leak credential encryption, and mobile trust gating.
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#141822] border border-white/5 space-y-2">
            <span className="text-[10px] uppercase font-mono text-[#3dd68c]">System Telemetry · DM Mono 400</span>
            <div className="text-xs font-mono text-[#f9fce8]">
              SHA256: 9e83f2a8c... · CRON: */15 * * * * · STATUS: FLIGHT_ARC_INITIALIZED
            </div>
          </div>
        </div>
      </section>

      {/* 4. Pack Manifest Table */}
      <section className="space-y-4 rounded-3xl bg-[#141822] border border-white/10 p-6">
        <div className="flex items-center justify-between pb-3 border-b border-white/5">
          <h3 className="font-bold text-base text-white">3D Models & PBR Textures Included</h3>
          <span className="text-xs font-mono text-[#f8c51f]">In repo under /figma-pack</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-3 rounded-xl bg-black/40 border border-white/5">
            <div className="text-[#f78701] font-semibold mb-1">3D Skeletal Rigged Meshes</div>
            <ul className="space-y-1 text-[#8b949e]">
              <li>• <span className="text-white">miss-minutes.glb</span> (High-poly 3D WebGL format)</li>
              <li>• <span className="text-white">miss-minutes-v2.glb</span> (Optimized lightweight format)</li>
              <li>• <span className="text-white">miss-minutes-rigged.fbx</span> (Full skeletal rig with facial bones)</li>
              <li>• <span className="text-white">miss-minutes-source.fbx</span> (Base geometry mesh)</li>
            </ul>
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-white/5">
            <div className="text-[#0093a5] font-semibold mb-1">2048x2048 PBR Textures</div>
            <ul className="space-y-1 text-[#8b949e]">
              <li>• <span className="text-white">Face_Texture.png</span> (Clockface texture map)</li>
              <li>• <span className="text-white">Arms_Texture.png</span> (Gloves & limbs texture)</li>
              <li>• <span className="text-white">Shoes_Texture.png</span> (Yellow boots texture)</li>
              <li>• <span className="text-white">Miss_minutes_Atlas.png</span> (Unified UV sheet)</li>
            </ul>
          </div>
        </div>
      </section>

    </div>
  );
}
