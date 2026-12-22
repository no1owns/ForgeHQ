# Colorway Studio v5 | Realism Lab

**Development preview. Not merged or deployed.**

Colorway Studio is an exploratory footwear branding tool. This milestone prioritizes a genuinely rendered sneaker with usable camera controls; logos and brand color editing are deferred.

## Implementation

- `index.html` contains the new responsive inspection UI, six camera presets, orbit interaction, zoom, reset, and explicit loading/failure states.
- `running-sneaker.glb` is the locally hosted CC0 model from [Innerscene](https://www.innerscene.com/tools/library/3d-parts/running-sneaker-c7a5a7eb). It has 16 mesh groups and 8 materials.
- The viewer uses pinned `@google/model-viewer@4.4.0` via jsDelivr, rather than the unreliable original custom WebGL pipeline.
- `.github/workflows/colorway-model.yml` downloads and commits the public-domain binary into this branch without manual upload. The workflow may be rerun if the model must be restored.

## QA required before merging

- [ ] Confirm the GLB response is 200 and the model displays on desktop and iOS Safari.
- [ ] Confirm photo-realistic detail, orientation and framing.
- [ ] Test three-quarter, lateral, medial, front, rear, and top presets.
- [ ] Test drag rotation, touch rotation, zoom and reset.
- [ ] Verify that loading errors are actionable.
- [ ] Capture screenshots of all angles, check console and verify responsive layout.
- [ ] Secure visual approval before merging or publishing.

**Hosting:** Existing ForgeHQ Pages deploys `main` only. This branch is not live. After approval, the expected URL is `https://theforgehq.com/projects/colorway-studio/`.

**Next milestone:** inspect model materials and assess individual-brand-color and logo mapping. Do not resume social export yet.
