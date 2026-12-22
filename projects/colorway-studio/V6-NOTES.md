# Colorway Studio v6: Brand palette + material styling

**Status:** development PR. No merge until shoe rendering and color mapping are visually checked.

## What's new

- Selectable example company palettes: Slack, Spotify, Figma, Adobe, Stripe, Notion, Salesforce, Nike-inspired, and Adidas-inspired, plus a custom palette.
- Editable primary, secondary, and accent hex colors.
- Three visual treatments: Balanced, Statement, and Tonal.
- Individual part colors for 8 **real GLB materials**, not decorative overlays.
- Soft Studio, Contrast, and Daylight lighting presentations.
- Toggle applied colors on/off to compare against the original textured model.
- Local browser preservation of the last concept.
- Existing six camera angles, touch/orbit, zoom and reset remain.

## Underlying asset / supported materials

The model is a **generic CC0 performance running sneaker**, not an authorized Nike or Adidas model. It has 16 meshes and these 8 named materials:

1. Blue engineered knit mesh
2. Grey synthetic overlay
3. White heel counter
4. White flat lace
5. White EVA foam midsole
6. Black rubber
7. Black twill lining
8. Grey moulded plastic

Colorway Studio updates materials through the public `model-viewer` scene graph interface and leaves the GLB's existing texture/normal/roughness maps in place. This is **multiplicative texture tinting**, not a physically calibrated recolored fabric shader. Some dark or blue original texture pixels can reduce precision, especially for light brand colors. Do not describe color previews as production-accurate.

The example brand palettes are illustrative references for concept exploration. They are not official or endorsed merchandise, and may not represent complete or current brand design systems. No corporate logos have been embedded.

## Where the shoe-brand options stand

Only the original **generic running sneaker** is implemented as a footwear geometry. Nike and Adidas are available as illustrative palette references only. Nike, Adidas, and other manufacturer-specific shoe models would require authorized, technically suitable assets with editable material zones, then a true shoe model selector. Do not relabel this model as a manufacturer-specific shoe.

## QA and release gates

- [ ] Automated JS syntax, model presence, named-material and HTML wiring checks pass.
- [ ] Test brand palette and each treatment applies visible changes on both shoes.
- [ ] Confirm eight part-color controls are mapped correctly.
- [ ] Confirm toggling Colorway off restores the original model's material colors.
- [ ] Confirm contrast/daylight lighting does not blow out white materials.
- [ ] Test all camera presets, zoom, touch rotation and smaller viewport scroll.
- [ ] Inspect in Chrome desktop and Safari on iPhone. Record screenshots.
- [ ] Get visual approval for realism/color fidelity before merging to main.

## Future milestone

Add authentic shoe silhouette options from appropriately licensed assets, improve calibrated recoloring of knit and synthetic overlays, and add projection or UV-based company logo placement. Social export remains deferred.
