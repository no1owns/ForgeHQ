# BrandKicks v10 · Asset-first realism and campaign photography

## Visual benchmark
Reference supplied by product owner: outdoor winter footwear campaign photo, a pair of white technical high-top sneakers resting naturally in real snow, with convincing material differentiation, stitching, tread, framing, and contact shadows. The reference is creative direction only, not an asset to redistribute or copy.

## What this branch implements

### Photographic scene workflow
- A winter campaign environment uses an actual licensed photographic snow surface rather than a flat gradient.
- The actual **current 3D shoe and selected company colorway** are captured and composited on the scene. No arbitrary generated sneaker is substituted.
- Poly Haven CC0 1K HDR environments provide matched cool outdoor lighting for winter and studio-lighting reference for standard product photography.
- Original 3D controls, colorways, both footwear models, and clean studio variants remain in place.
- 1800×1200 rendered PNG scene output includes background, product, image finishing, and concept labeling.

### Candidate replacement assets
Two new original unbranded CC BY 4.0 candidates are now **wired to the v10 development configurator**, not live production:
- `candidates/running-shoe.glb`, 76,857 triangles, 13 named material groups, 10 images, 2 shoe meshes.
- `candidates/court-sneaker.glb`, 85,279 triangles, 12 named material groups, 14 images, 2 shoe meshes.

The original candidate files, neutral brand-ready variants, and old production shoes are retained separately. The v10 interface uses `running-brandready.glb` and `court-brandready.glb` only on this branch. Compare in `asset-review.html` and test eight defined color roles on both shoes. A higher polygon count alone is not proof of material or silhouette realism. Preserve brand-editability: any selected candidate must map individual named parts to palette controls before launch.

## Attribution / licenses
- Winter background photograph: "Fresh snow with textured surface" by Fabrizio Conti, via Unsplash, https://unsplash.com/photos/landscape-photo-of-snow-wcPrymw_d3A, Unsplash License. The image is used as a photographic backdrop, not sold standalone.
- Studio HDR lighting: "Photo Studio 01" by Sergej Majboroda, Poly Haven, CC0, https://polyhaven.com/a/photo_studio_01.
- Winter HDR lighting: "Snow Field 2" by Sergej Majboroda, Poly Haven, CC0, https://polyhaven.com/a/snow_field_2.
- Running Shoe and Court Sneaker models: vinish.dev, https://vinish.dev/free-3d-models/shoes, CC BY 4.0. Model credit is required and included in their GLB asset copyright metadata; UI usage also needs visible attribution after any asset promotion.

## Release gates
- [ ] Browser confirms both newly licensed candidate models load with correct material groups on desktop and phone.
- [ ] Visual comparison shows actual increase in detail without disjointed mesh surfaces, jagged panels or toy-like appearance.
- [ ] Connect selected candidates to working company-brand and part-color edit controls (not only inspectable).
- [ ] Winter and studio PNGs are different, have 1800×1200 output, and visibly match actual current shoe colors.
- [ ] Transparency, contact shadow, scale and scene lighting are consistent with product photograph direction.
- [ ] Manual Chrome desktop and iOS Safari inspection, product owner approval.
- [ ] Full attribution and performance evaluation for any final selected models.

## Realism boundary
A photo background alone does **not** make a simplified 3D shoe look real. The current source runner looks visibly low-detail even in a real snow photographic plate. A genuine high-end footwear product photo requires a better modeled shoe and ideally physically modeled studio/snow contact in an offline renderer or a GPU backend. BrandKicks on static GitHub Pages uses browser PBR rendering and image compositing, not offline path tracing.

Do not merge or announce this as photorealistic until these conditions are met.

## Implementation notes after initial review
- New candidate GLBs passed browser screenshot QA on desktop and mobile; the authored shapes are visibly more detailed and material regions are coherent compared with the previous photoscan and very simplified runner.
- Each candidate was neutralized at *selected diffuse textures only* to support brand tinting. Geometry, UVs, normal and roughness maps, material names, and CC BY authorship were preserved.
- Configurator uses 8 named editing groups for the runner and 8 for the court sneaker, mapping all 13 and 12 authored PBR materials.
- V10 photo scene uses licensed snow photo, matched Poly Haven snow-field HDRI, and the actual rendered colorway. Not an AI-generated shoe photograph.
- Higher-detail models help substantially, but current GLB and client-side canvas rendering are still not full professional path-traced product photography.
