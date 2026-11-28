# Design System: Miss Minutes Executive Workspace & Showcase (TVA Standard)
**Skill:** stitch-taste-design / stitch-utilities
**Status:** Approved & Enforced

---

## Configuration — Style Dials

| Dial | Level | Description |
|---|---|---|
| **Creativity** | `9` | Retro-futuristic TVA aesthetic, rich analog CRT/warm phosphor accents, authentic Miss Minutes mascot personality. |
| **Density** | `6` | Balanced Cockpit: clear visual hierarchy, focused narrative flow, informative telemetry panels. |
| **Variance** | `7` | Asymmetric split-screen architecture, offset content modules, staggered feature badges. |
| **Motion Intent** | `8` | 60 FPS hardware-accelerated clock hands, organic sinusoidal breathing, interactive pupil tracking, phosphor pulse. |

---

## 1. Visual Theme & Atmosphere
The atmosphere is a mid-century retro-futuristic administrative console inspired by the Time Variance Authority (TVA). Deep obsidian slate surfaces, calibrated warm amber indicators, and rich cream accents replace muddy darks. The interface feels tactile, reliable, cinematic, and alive.

---

## 2. Color Palette & Functional Roles
- **Obsidian Canvas** (`#0D0F14`) — Primary backdrop surface with subtle radial amber vignette.
- **TVA Console Panel** (`#141822`) — Sidebar and card base, dark slate with blue-gray undertones.
- **Surface Elevation** (`#1B212F`) — Elevated cards, message blocks, and active states.
- **Surface Border** (`rgba(247, 135, 1, 0.18)`) — Delicate glass amber borders with subtle glow.
- **Miss Minutes Amber** (`#F78701`) — Primary identity accent, active rings, primary call-to-actions.
- **TVA Dial Yellow** (`#F8C51F`) — High-priority highlight, active ticks, presence indicators.
- **Warm Shadow** (`#D94F0C`) — Rim shadows, hover states, and depth accents.
- **Cream Ivory** (`#F8F6C8`) — Mascot eyes, badge texts, secondary highlights.
- **TVA Ghost White** (`#F9FCE8`) — Primary text and crisp contrast headers.
- **TVA Muted Slate** (`#8B949E`) — Secondary descriptive text, labels, and metadata.
- **Sacred Timeline Green** (`#3DD68C`) — Connected / healthy service state indicator.
- **Nexus Warning Red** (`#EF4444`) — Critical threshold warnings and abort actions.

---

## 3. Typography Architecture
- **Display & Headings:** System Modern Sans (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`) with track-tight spacing (`-0.035em`) and strong weight contrast (700 / 800).
- **Body:** Relaxed leading (`1.65–1.8`), crisp off-white text (`#F9FCE8`), never clinical low-contrast gray.
- **Monospace Telemetry:** Monospace (`ui-monospace, SFMono-Regular, "Cascadia Code", Menlo, monospace`) for timestamps, cron strings, SHA-256 hashes, and tool signatures.

---

## 4. Layout & Interaction Rules (Taste Directives)
- **Asymmetric Split Hero:** Centered generic heroes are BANNED. The hero uses a left-aligned bold typographic statement with live status telemetry paired with a right-aligned interactive Miss Minutes clock mascot.
- **No Generic Card Rows:** The generic "3 equal cards horizontally" is BANNED. Features use an asymmetric layout (large primary card with live interactive preview + staggered 2-column secondary cards with icon badges).
- **Tactile Buttons:** Push feedback with slight scale reduction (`scale-95`), warm amber rim glow on hover, zero neon purple AI clichés.
- **Perpetual Micro-Motion:**
  - Clock hands on Miss Minutes real-time tick in sync with the user's OS clock.
  - Subtle phosphor scanline overlay with soft CRT flicker animation.
  - Ambient breathing cycle (`sin/cos` 4-second period).

---

## 5. Anti-Patterns (Strictly Banned)
- ❌ No generic "AI Purple / Indigo neon gradient" buttons.
- ❌ No pure black (`#000000`) surfaces.
- ❌ No overlapping unreadable text over images.
- ❌ No "Scroll to explore" filler text or bouncing arrow chevrons.
- ❌ No clinical low-contrast gray body text.
