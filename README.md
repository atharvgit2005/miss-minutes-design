# ⏱️ Miss Minutes — Official UI/UX Design System & App Suite

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-success?style=for-the-badge&logo=github)](https://atharvgit2005.github.io/miss-minutes-design/)

[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19.0-blue.svg)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-black.svg)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4.0-38bdf8.svg)](https://tailwindcss.com/)

> **The complete interactive design system, Desktop & Mobile UI previews, 3D character rig, and Figma asset pack for Miss Minutes — your personal AI companion.**

🌐 **Live Interactive App Suite**: [https://atharvgit2005.github.io/miss-minutes-design/](https://atharvgit2005.github.io/miss-minutes-design/)

---

## 🌟 Overview

This repository hosts the official design language, specifications, and interactive previews for the **Miss Minutes** ecosystem:
- **Desktop App Design**: The full retro-futuristic administrative cockpit with 5 operational screens (Control Room, Time Stream, Memory Vault, Minutes Chat, and Systems & Connectors).
- **Mobile App Design**: The 390px companion client featuring circular tab navigation, slide-out left drawer with Cloud Apps & Account, and Remote Trust Gate approval flows.
- **3D Character Rig**: Interactive WebGL scene featuring Miss Minutes animated via Three.js with real-time cursor tracking, waving, and lighting controls.
- **Figma Character Pack**: 100% scalable vector SVGs, 3D models (`.glb`, `.fbx`), PBR texture maps, and high-resolution renders ready for Figma and motion design.
- **Design System Specifications**: Full token definition blending Wada Sanzo's classic Japanese palette with TVA warm-amber CRT terminal aesthetics.

---

## 🚀 Quickstart

Run the interactive preview suite locally:

```bash
# 1. Clone repository
git clone https://github.com/atharvgit2005/miss-minutes-design.git
cd miss-minutes-design

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🗂️ Interactive Suite Modes

The web preview application provides instant hash-based routing between 5 interactive design modes:

| Mode | URL Hash | Description |
|---|---|---|
| **Desktop App** | `#/desktop` | Interactive desktop workspace with telemetry, status cards, and the 5 administrative cockpit screens. |
| **Mobile App** | `#/mobile` | Authentic 390px phone mockup featuring Chat, Home, Schedule, Vault, slide-out drawer, and 1-tap Trust Gate approval. |
| **3D Character Rig** | `#/3d` | Real-time Three.js WebGL canvas with orbit controls, skeletal animation, wireframe inspection, and custom lighting. |
| **Design System & Figma** | `#/design-system` | Color swatches with 1-click hex copy, typography scale, and live Figma vector SVG previews. |
| **Marketing Website** | `#/website` | Showcase landing page featuring the 3D hero, tilt cards, platform strip, and download triggers. |

---

## 🎨 Color Playbook: Wada Sanzo + TVA CRT

Our palette fuses the analog warmth of the Time Variance Authority with Sanzo Wada's classic Japanese color dictionary:

| Swatch | Color Name | Hex Code | Purpose |
|---|---|---|---|
| ⚪ | **Pure Washi Paper** | `#fffdf8` | Crisp background highlights and clean text contrast |
| 📜 | **Warm Washi Sand** | `#f5f0e5` | Paper tone neutral canvas |
| 🖋️ | **Sumi Ink** | `#111314` | High-contrast terminal base and crisp headings |
| 🌌 | **Prussian Deep Navy** | `#12354e` | Elevated cockpits and navigation card anchors |
| 🍊 | **Vermilion Persimmon** | `#d96629` | Miss Minutes character mascot & primary focus rings |
| 🩵 | **Cerulean Teal** | `#0093a5` | Telemetry data streams and bridge indicators |
| 🍵 | **Matcha Pine** | `#437742` | Healthy services, approval actions, and verified states |
| 🔴 | **Crimson Lacquer** | `#ab2439` | Critical threshold warnings and abort trust gates |
| ⬛ | **Obsidian Slate** | `#0d0f14` | Primary dark canvas background |
| ⚡ | **Warm Phosphor Amber** | `#f8c51f` | CRT indicators and proactive attention highlights |

---

## 📁 Figma & 3D Character Pack (`/figma-pack`)

Everything you need to design Miss Minutes interfaces in Figma or 3D tools:

```text
figma-pack/
├── vector-svgs/                      # 100% Vector, layer-grouped for Figma
│   ├── miss-minutes-happy.svg        # Default cheerful smile with rosy cheeks & eyes
│   ├── miss-minutes-wink.svg         # Playful winking expression
│   ├── miss-minutes-think.svg        # Quizzical inquiring expression with raised brow
│   ├── miss-minutes-alert.svg        # Timeline alert / gasp expression
│   ├── miss-minutes-clockface.svg    # Blank master face canvas for custom rigging
│   ├── miss-minutes-fullbody.svg     # Full character with noodle arms, gloves & yellow boots
│   └── miss-minutes-official-badge.svg # Compact TVA seal icon badge
│
├── 3d-models/                        # 3D Skeletal Rigged Meshes
│   ├── miss-minutes.glb              # High-poly animated 3D GLTF model (Standard)
│   ├── miss-minutes-v2.glb           # Web/mobile-optimized lightweight GLTF model
│   ├── miss-minutes-rigged.fbx       # Full skeletal rig with facial bones (Blender / Unity)
│   └── miss-minutes-source.fbx       # Base geometry mesh
│
├── textures/                         # 2048x2048 PBR Textures
│   ├── Face_Texture.png              # Clockface texture map
│   ├── Arms_Texture.png              # Glove & limb texture map
│   ├── Shoes_Texture.png             # Yellow boots texture map
│   └── Miss_minutes_Atlas.png        # Unified UV atlas texture sheet
│
└── renders/                          # Transparent High-Resolution PNG Renders
    ├── miss-minutes-icon-512.png     # 512x512 app icon
    └── miss-minutes-splash-highres.png # High-resolution hero splash render
```

### Drag-and-Drop into Figma
1. Open any Figma canvas.
2. Drag any file from `figma-pack/vector-svgs/` directly onto the canvas.
3. Every SVG retains semantic named groups: `Clock-Body`, `Tick-Marks`, `Hands`, `Left-Eye`, `Right-Eye`, `Rosy-Cheeks`, and `Mouth`.

---

## 🏗️ Repository Architecture

```text
miss-minutes-design/
├── figma-pack/           # Complete Figma character pack (3D, SVGs, textures)
├── public/
│   ├── figma-svgs/       # Scalable SVGs for live browser preview
│   ├── models/           # miss-minutes.glb for WebGL 3D canvas
│   └── favicon.png       # Official 512px circular app icon
├── src/
│   ├── components/
│   │   ├── DesktopAppPreview.tsx    # Desktop Cockpit Preview
│   │   ├── MobileAppPreview.tsx     # 390px Mobile Phone Simulation
│   │   ├── ThreeDCharacterPreview.tsx # Interactive Three.js 3D Viewport
│   │   ├── DesignSystemShowcase.tsx # Color swatches, typography, SVG catalog
│   │   ├── IntegrationBrandIcon.tsx # Official Google, Slack, GitHub, Linear, Notion, n8n SVGs
│   │   └── SuiteNav.tsx             # Floating Mode Switcher Bar
│   ├── App.tsx           # Full Desktop Workspace implementation
│   ├── AppSuite.tsx      # Multi-mode preview container & hash router
│   ├── Website.tsx       # Marketing showcase page with 3D hero
│   └── main.tsx          # Application entry point
├── DESIGN.md             # Semantic design system specification
├── MOBILE_SPEC.md        # Mobile companion UX specification
└── SITE.md               # Site constitution & taste directives
```

---

## 🔗 Related Repositories

- 🤖 **Core Engine & Desktop Application**: [miss-minutes](https://github.com/atharvgit2005/miss-minutes) — Electron, CUA automation, wake-word detection, and cloud brain.
- 📦 **Releases & Binary Distribution**: [miss-minutes-releases](https://github.com/atharvgit2005/miss-minutes-releases) — Installers (`.exe`) and Android packages (`.apk`).

---

## 📄 License

MIT © [Atharv Paharia](https://github.com/atharvgit2005)
