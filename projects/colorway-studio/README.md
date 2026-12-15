# Colorway Studio / v5 realism milestone

Status: **development only, not approved or deployed**.

Colorway Studio is a brand-first footwear previewer for brand/creative exploration. The immediate milestone is a reliable, realistic 3D sneaker viewer before building brand customization.

## Existing prototype

Source archive: `Colorway Studio v5 - Real Model.zip` from the ChatGPT project handoff.

The archive contains:
- `index.html` (custom WebGL2 viewer, angle controls and loading/error states)
- `running-sneaker.glb` (12,455,428 bytes, textured sneaker pair)
- `README.md` (original notes)

**These implementation files still need to be committed to this branch together.** This README alone is not a running application. Do not merge or advertise a preview URL until the assets and QA are complete.

## Expected repository structure

```
projects/colorway-studio/
  index.html
  running-sneaker.glb
  README.md
```

Avoid CDN dependencies, third-party viewer embeds, and external model fetches. Load the asset via a path relative to this page so GitHub Pages works both at /ForgeHQ/ and on a custom domain.

## QA checklist

- [ ] Commit original v5 HTML and GLB into `projects/colorway-studio/`.
- [ ] Confirm GLB response 200 and correct binary length on a real HTTP server.
- [ ] Verify WebGL rendering (not just JS syntax), texture mapping and correct camera framing.
- [ ] Verify hero, lateral, medial, front, rear and top angle presets.
- [ ] Verify rotation, zoom, reset and touch gestures.
- [ ] Check desktop Safari/Chrome and iOS Safari, with visual screenshots.
- [ ] Make loading failures actionable; no indefinite spinner.
- [ ] Ensure no regressions elsewhere in ForgeHQ.
- [ ] Only then open a PR, review and deploy.

## Important technical note

The original v5 HTML uses a hand-written GLB/WebGL2 pipeline. Before trusting it, inspect support for glTF scene-node transforms, normals/textures, orientation, indexed geometry, and lighting. A local/pinned Three.js + GLTFLoader + OrbitControls implementation is an acceptable alternative if it makes the experience more reliable.

Scope now: rendering and inspection only. Brand colors, logos, material editing, social exports and additional sneaker models are deferred.
