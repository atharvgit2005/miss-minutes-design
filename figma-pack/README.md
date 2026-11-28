# ⏱️ Miss Minutes — TVA Animated Character Pack for Figma & 3D

Welcome to the official **Miss Minutes** Character Asset Pack, curated for **Figma UI/UX design**, interactive prototyping, 3D workflows, and motion design.

---

## 📁 Pack Structure

```text
miss-minutes-figma-character-pack/
├── 3d-models/
│   ├── miss-minutes.glb              # High-poly animated 3D GLTF model (Standard)
│   ├── miss-minutes-v2.glb           # Web/mobile-optimized lightweight GLTF model
│   ├── miss-minutes-rigged.fbx       # Full skeletal rig with facial bones (Mixamo/Blender/Unity)
│   └── miss-minutes-source.fbx       # Base geometry FBX mesh
│
├── vector-svgs/                      # 100% Vector, layer-grouped for Figma
│   ├── miss-minutes-happy.svg        # Default cheerful southern smile with eyes & cheeks
│   ├── miss-minutes-wink.svg         # Playful winking expression
│   ├── miss-minutes-think.svg        # Quizzical/inquiring expression with raised brow
│   ├── miss-minutes-alert.svg        # Timeline alert / gasp expression
│   ├── miss-minutes-clockface.svg    # Blank master face canvas for custom rigging
│   ├── miss-minutes-fullbody.svg     # Full character with noodle arms, gloves & yellow boots
│   └── miss-minutes-official-badge.svg # Compact TVA seal icon badge
│
├── textures/                         # High-resolution PBR texture maps
│   ├── Face_Texture.png              # 2048x2048 clock face texture map
│   ├── Arms_Texture.png              # 2048x2048 glove & arm texture map
│   ├── Shoes_Texture.png             # Yellow boots texture map
│   └── Miss_minutes_Atlas.png        # Unified UV atlas texture sheet
│
└── renders/                          # Transparent PNG renders for instant mockups
    ├── miss-minutes-icon-512.png     # 512x512 app icon
    └── miss-minutes-splash-highres.png # High-resolution hero splash render
```

---

## 🎨 How to Use in Figma

### 1. Vector SVGs (Instant Drag-and-Drop)
1. Open your Figma canvas.
2. Drag any file from `vector-svgs/` directly onto the canvas.
3. Every file retains **semantic named groups** in Figma's Layers Panel:
   - `Clock-Body` (Outer rim, radial gradient face)
   - `Tick-Marks` (12 hour indicators)
   - `Hands` (Hour hand, minute hand, center pivot)
   - `Left-Eye` & `Right-Eye` (Sclera, pupil, catchlights, eyelashes, eyebrows)
   - `Rosy-Cheeks` (Blush ellipses)
   - `Mouth` (Lips, teeth, tongue, dimples)
4. **Prototyping & Smart Animate**:
   - Turn `miss-minutes-happy.svg`, `miss-minutes-wink.svg`, and `miss-minutes-think.svg` into Figma Component Variants.
   - Use Figma's **Smart Animate** (Ease Out 300ms) to create smooth blinking, winking, and hand-rotation transitions.

### 2. 3D Models (`.glb`) in Figma
Figma supports interactive 3D viewing via popular community plugins:
- **Vectary 3D Elements**:
  - Run plugin in Figma: Plugins > Vectary 3D.
  - Import `3d-models/miss-minutes-v2.glb`.
  - Position lighting, choose camera angle, and hit "Apply to canvas" for a live 3D render.
- **Spline**:
  - Drag `miss-minutes.glb` into Spline (spline.design), add timeline idle bobbing, and copy the Spline embed link or render into Figma.
- **Mockup / 3D for Figma**:
  - Direct drag-and-drop of `.glb` models into 3D viewport plugins.

### 3. Rigged FBX in Blender / Maya
- If you want custom animations (walking, jumping, pointing at screens):
  1. Open Blender or Maya.
  2. File > Import > FBX > `3d-models/miss-minutes-rigged.fbx`.
  3. Assign textures from `textures/` to the corresponding materials.
  4. The model features full arm, leg, spine, and facial bone hierarchies.

---

## 🎯 TVA Color Palette Tokens

Use these hex codes in your Figma Color Styles to match the canonical Time Variance Authority aesthetic:

| Token Name | Hex Code | Purpose |
|------------|----------|---------|
| **TVA Amber Primary** | `#F78701` | Clock face gradient midtone, primary branding |
| **TVA Golden Glow** | `#FFA62B` | Clock face highlight & inner ring |
| **TVA Deep Rust** | `#D94F0C` | Clock face gradient shadow edge |
| **TVA Mahogany Brown** | `#5C1600` | Clock rim outer border & dial tick marks |
| **Obsidian Dark** | `#3A0D00` | Clock hands, eyes, line strokes |
| **Cheek Blush** | `#FF5226` | Rosy cheek ellipses (45% opacity) |
| **TVA Yellow Boot** | `#F8C51F` | Boots and center pivot pin |
| **Sclera Cream** | `#FFFEE2` | Eye whites and smile teeth highlight |
| **Tongue Coral** | `#F87272` | Cheerful mouth tongue accent |

---

*For all time. Always.*  
*Packaged for Figma UI/UX Designers & Animators.*
