# Dawnfall: Dominion — Optional GLB / GLTF 3D Asset Override Guide

By default, Dawnfall uses its built-in articulated Three.js military rigs (60 FPS mobile-ready, zero extra downloads).
If you create or export custom sculpted `.glb` models in **Blender**, place them in this folder (`assets/models/`) and map them inside `config.js` under `customModels`.

## Technical Specifications (Phase 1 Standard)
- **Format:** Binary `.glb` (glTF 2.0, embedded PBR textures)
- **Scale & Orientation:** `1 unit = 1 meter`, character height `1.80m` (7.5 heads), standing at `Y = 0` feet-on-ground, facing `+Z` forward
- **Polygon Budgets:**
  - Ordinary Soldiers: `1,000 – 5,000` triangles (LOD0) / `< 1,500` triangles (LOD1)
  - Commanders / Heroes: `5,000 – 15,000` triangles (LOD0)
- **PBR Materials:** Principled BSDF (Base Color, Metallic, Roughness, Normal map; max `1024x1024` mobile / `2048x2048` PC)
- **Standard Equipment Socket Empty / Bone Names:**
  - `hand_R` (primary weapon anchor)
  - `hand_L` (shield / bow / torch anchor)
  - `head_helm` (helmet / crown / hood anchor)
  - `back_mount` (cape / quiver / commander banner anchor)
- **Recommended Animation Clip Names (Mixamo / Blender NLA):**
  - `idle`, `walk`, `run`, `attack`, `block`, `shoot`, `hit`, `death`, `victory`
