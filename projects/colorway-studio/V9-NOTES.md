# BrandKicks v9 | Editable low-tops and studio rendering

Status: development PR, not published to main.

## Problem corrected

The source lifestyle GLB had one mesh primitive and one PBR material, so no section-level editing was possible. The previous studio mockup simply placed a low-resolution browser screenshot over a CSS gradient; that cannot make a basic render photorealistic.

## Implementation

### Editable lifestyle low-top
- `scripts/segment_lowtop.py` partitions the source GLB's existing triangle indices into six independently tintable PBR material primitives: **Leather toe, Leather quarter, Leather heel, Collar & tongue, Sole edge, Rubber base**.
- Source vertex positions, UVs, normals, embedded diffuse/roughness/normal textures and original shoe silhouette are preserved.
- Correct source material's metallic factor from 1 to 0 to avoid treating leather and rubber as metal.
- The latest segmentation groups 799 existing connected mesh surfaces into six logical material categories, avoiding earlier jagged triangle cuts. This follows source surface boundaries rather than hand-authored manufacturing patterns. It still requires visual inspection.
- The source low-top remains available as `white-leather-sneaker.glb`; new `white-leather-sneaker-editable.glb` is used in the configurator.
- Brand cards and Signature/Understated/Expressive treatments now work without jumping to the performance runner.
- The existing editable material panel switches automatically between 8 runner and 6 low-top regions.
- Neutral original-vs-neutral texture toggle is runner-only, since the low-top has a different texture pipeline.

### Rendering quality
- Applies model-viewer's `environment-image="neutral"` and `tone-mapping="agx"` for balanced, non-metallic footwear lighting.
- `studio-render.js` takes a higher resolution capture of the *actual current colored 3D sneaker*, preserving selected colors and camera angle.
- Composes an 1800 x 1200 studio presentation with seamless/editorial/contrast variants, soft gradients, floor/contact shadows, vignette, subtle grain, and labels.
- Studio preview and exported PNG now use the *same composited image* rather than drawing a second mismatched layout at download time.
- Render is based on existing 3D models. **It is not generative AI photorealism, offline path-traced photography, or a substitute for professional 3D shoe assets.** Source geometry and texture quality still constrain the result.

## QA requirements
- [ ] GitHub source and GLB validation for six lifestyle materials.
- [ ] Chrome desktop and Safari iPhone WebGL visual checks.
- [ ] All six material zones visibly change, and brand palettes apply to the lifestyle shoe.
- [ ] Preview/saved studio PNG match and show real customized model with contact shadow.
- [ ] No model clipping in hero, top, lateral/medial view and high-res studio capture.
- [ ] Evaluate coarse region boundaries; if they do not follow visible leather panel seams, replace with a better authored low-top GLB.
- [ ] Check asset performance on mobile, PNG export and background transparency.

## Next realism milestone
A high-end photoreal result would require a hand-authored high-poly shoe asset with physically measured leather/knit materials and stitching, plus a calibrated HDRI/backdrop and ideally Blender Cycles or an equivalent offline/cloud renderer. The v9 capture produces a more polished browser render, not an unlimited photo-generation system.

## v9.1 workspace and visual QA additions

- Desktop controls no longer form a long stack: camera actions move below the hero stage, while silhouette, brand colors and fine material settings occupy a three-tab sticky inspector.
- The shoe occupies more of the stage on desktop. Mobile uses a wider initial camera distance to avoid clipping.
- The source performance runner's neutralized texture process now preserves more weave/grain contrast rather than flattening every base-color map.
- Knit, overlays, foam, laces and rubber use distinct PBR roughness values; all remain approximations until a better-authored high-resolution runner mesh is available.
- The first low-top screenshot exposed jagged material transitions, so geometric triangle bands were replaced with connected-surface segmentation. This was a visual QA correction, not just a green CI check.
- GitHub browser QA at 1400px showed a 949px product stage, 342px inspector, no page overflow, six low-top regions, and successful 3D model loads for both shoes.
