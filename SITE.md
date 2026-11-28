# Stitch Project Constitution: Miss Minutes Showcase Website (TVA Theme)
**File:** `.stitch/SITE.md`  
**Skill:** `stitch-utilities/site-md`  
**Design Reference:** `.stitch/DESIGN.md`

---

## 1. Core Identity
- **Project Name:** Miss Minutes Showcase & Telemetry Portal
- **Stitch Project ID:** `miss-minutes-tva-portal`
- **Mission:** Provide an immersive, interactive, retro-futuristic showcase website for the Miss Minutes Autonomous AI Companion (Desktop CUA + Android Mobile Node), featuring an interactive in-browser clock companion, direct downloads (APK & Windows), interactive feature tours, and TVA Sacred Timeline telemetry.
- **Target Audience:** Developers, AI enthusiasts, power users looking for local-first autonomous AI desktop companions with mobile control and privacy.
- **Voice:** Retro-futuristic, confident, charming Southern warmth (authentic Miss Minutes persona), precision administrative authority (Time Variance Authority).

---

## 2. Visual Language & Vibe
- **Primary Vibe:** Retro-futuristic TVA administrative console (mid-century 1970s analog warmth + futuristic amber hologram).
- **Secondary Vibe:** Tactile, dark-mode obsidian glassmorphism with high-contrast warm phosphor indicators.
- **Tertiary Vibe:** Perpetual micro-motion — ticking clock hands synced to real time, live phosphor scanlines, harmonic breathing avatar.

### Color Tokens
- Obsidian Background: `#0D0F14`
- TVA Console Surface: `#141822`
- Elevated Card / Panel: `#1B212F`
- Miss Minutes Accent Amber: `#F78701`
- TVA Dial Bright Gold: `#F8C51F`
- Warm Rim Shadow: `#D94F0C`
- Ivory Cream: `#F8F6C8`
- Crisp Off-White: `#F9FCE8`
- Sacred Timeline Green: `#3DD68C`
- TVA Warning Crimson: `#EF4444`

---

## 3. Architecture & File Structure
```
website/
├── index.html                   # HTML entry with custom retro fonts & favicon
├── package.json                 # React 18, Vite, Lucide-react, Tailwind CSS
├── vite.config.ts               # Vite configuration with base path support
├── tailwind.config.js           # TVA custom color tokens & keyframes
├── src/
│   ├── main.tsx                 # App mount
│   ├── index.css                # TVA scanlines, phosphor glows, design tokens
│   ├── App.tsx                  # Primary showcase single-page application
│   └── components/
│       ├── Header.tsx           # Sticky glassmorphism nav with timeline status badge
│       ├── Hero.tsx             # Striking headline with interactive Miss Minutes clock mascot
│       ├── CompanionWidget.tsx  # Live interactive SVG/Canvas Miss Minutes face with expressions
│       ├── FeatureGrid.tsx      # Desktop CUA, Mobile Companion, NOD Graph, Vault
│       ├── MobileShowcase.tsx   # Mobile APK download with SHA-256 and QR/sideload guide
│       ├── TelemetryBar.tsx     # Real-time TVA status indicators (Sacred Timeline monitor)
│       ├── InteractiveDemo.tsx  # Browser interactive chat & voice sandbox
│       └── Footer.tsx           # TVA disclaimer, GitHub links, documentation
└── public/
    └── assets/                  # Miss Minutes icons, vector badges, favicon
```

---

## 4. Live Sitemap
- `[x]` `/` — Single-page immersive showcase (Hero, Mascot Widget, Features, Mobile APK Center, Interactive Demo, Telemetry, Footer)
- `[x]` `/#features` — Desktop CUA, Offline Voice, NOD Graph & Vault details
- `[x]` `/#mobile` — Standalone Android APK download, SHA-256 checksum & setup
- `[x]` `/#demo` — Interactive in-browser companion chat & expression sandbox
- `[x]` `/#telemetry` — Live mock Sacred Timeline stability monitor

---

## 5. The Roadmap (Backlog)
- **High Priority (Completed):**
  - [x] Responsive layout with TVA phosphor retro theme
  - [x] Live SVG/Canvas Miss Minutes clock avatar with real-time hands and expression triggers
  - [x] Direct APK download link (`MissMinutes.apk`) with checksum and sideload steps
  - [x] Desktop app feature tour (Screen CUA, NOD visual graph, local LLM/TTS)
- **Medium Priority:**
  - [x] Interactive chat playground allowing users to test Miss Minutes voice/personality in browser
  - [x] Sound effects toggle (TVA retro terminal clicks & chimes)
- **Low Priority:**
  - [x] GitHub repository star button & release assets
  - [x] WebGL timeline branch visualizer

---

## 6. Creative Freedom Guidelines
- **Strict Anti-Generic Rules:** No generic AI purple button glows, no centered hero with 3 horizontal cards. Follow asymmetric split layouts, rich typography contrast, and tactile feedback on all interactive elements.
