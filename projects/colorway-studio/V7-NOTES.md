# Colorway Studio v7 | Realism and silhouette iteration

**Status:** development review. This branch is based on `feature/colorway-studio-v6`; v6 remains unmerged to main. Do not merge either until visual QA.

## Delivered

1. **Brand-ready runner textures.** The existing CC0 16-mesh, 8-material model has a blue base-color knit texture. `scripts/neutralize_glb.py` transforms only its embedded base-color JPEGs to pale neutral tonal detail, while leaving geometry, normal maps, UVs, original textures and PBR material configuration intact. It creates `running-sneaker-neutral.glb` using GitHub Actions and Pillow. The original `running-sneaker.glb` remains intact.
2. **Two texture modes.** Colorway Studio uses the neutral model by default when present; an Original Scan control switches back to the blue source. The brand palettes and eight material controls from v6 apply to the runner. It does not claim spectrophotometer-level color accuracy.
3. **Second silhouette.** A distinct [White Leather Sneaker](https://mint.gg/free-3d-models/white-leather-sneaker) is sourced as a CC0 1.6 MB GLB. The model is a single mesh and single PBR material, therefore its in-app use is **inspection only**, with part-level customization hidden. GitHub Actions downloads it to `white-leather-sneaker.glb`.
4. **Failure handling.** If the neutral GLB is unavailable, the original runner remains accessible. If the lifestyle GLB is unavailable, the selection stays on runner.
5. **No unauthorized branded silhouettes.** Nike and Adidas remain palette references only. Both sneakers are unbranded.

## QA before merging

- [ ] GitHub Actions has built both binary files (check model commits and GLB validation).
- [ ] `node --check projects/colorway-studio/configurator.js` passes.
- [ ] Test desktop Chrome, macOS Safari, and iPhone Safari with real GLB render.
- [ ] Verify blue runner original vs neutral base differs, and bright yellow, white and other brand colors work on neutral textures.
- [ ] Confirm normals still reveal knit/rubber/foam detail under three studio-lighting modes.
- [ ] Confirm brand presets, hex editing and colorway recipes survive changing camera angles.
- [ ] Confirm lifestyle selector opens a distinctly different single low-top shoe, and appropriately disables editable region controls.
- [ ] Confirm returning to the runner restores brand editing and asset switch controls.
- [ ] Confirm 6 camera views, orbit, touch gestures, zoom, reset, and readable mobile UI.
- [ ] Record screenshots and obtain visual design approval.

## Known limitations and next decision

- Normal maps are inherited; this is not a new hand-modeled shoe with enhanced geometry. Improving panel construction and stitching further requires a higher-detail, region-segmented 3D asset.
- The white leather lifestyle GLB has only 1 mesh/1 material, so independently recolorable panels would require segmentation or replacement. **Do not suggest its entire upper is independently customizable.**
- The neutralization intentionally strips original base color photography but preserves microstructure using neutral luminance + original normals. This may flatten certain printed patterns. Check it visually.
- Branding is illustrative, not a licensed Nike or Adidas footwear previewer.
- The existing viewer uses Google model-viewer CDN for renderer code; binary shoe assets live in the repository. A fully self-hosted JS bundle could be added after QA.
- Social export and logos remain out of scope for this iteration.

## Asset licensing

- Performance runner: [Innerscene Running Sneaker](https://www.innerscene.com/tools/library/3d-parts/running-sneaker-c7a5a7eb), CC0.
- Lifestyle low-top: [Mint White Leather Sneaker](https://mint.gg/free-3d-models/white-leather-sneaker), CC0.
