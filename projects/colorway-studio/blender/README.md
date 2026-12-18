# BrandKicks: Physically Rendered Studio Workflow

**Status:** proof-of-concept on `feature/brandkicks-v10-campaign-studio`. Does not change production or replace the interactive `<model-viewer>` preview.

## Why a second renderer?

The existing `studio-render.js` is a browser screenshot composited on a photograph. It cannot accurately simulate shoe-to-snow occlusion, subsurface snow, physically cast soft shadows, or material interactions. Blender Cycles is a path tracer that works from the original selected **3D shoe geometry**, not a brand-agnostic AI-generated shoe.

`blender/render_cycles.py` imports either higher-detail authored sneaker model, applies the selected colors to eight actual named material groups, then builds a physically modeled set:

- **Winter:** 146×146-quads snow surface with drift/micro relief, shallow footprint depression, sparse ice crystals, rough/subsurface snow shader, HDRI overcast lighting and broad softboxes.
- **Studio:** matte continuous floor, photographic studio HDRI and large softboxes.
- Perspective-matched product camera, 70 mm-equivalent product composition, AgX color management, Cycles path tracing/denoising, real ray-traced contact shadows.
- A manifest JSON documents the exact shoe, scene, colors, render settings, model source and license.

## From interactive shoe to rendered image

1. In the normal BrandKicks configurator, choose a shoe, brand palette, treatment and individual colors.
2. Open **Create studio render**, choose **Winter Campaign** (or another stage), and click **Export Cycles brief**. This downloads `brandkicks-<shoe>-<brand>-cycles.json` containing the exact colors.
3. Open the project in Blender 4.x, then run:

```bash
blender --background --threads 4 --python projects/colorway-studio/blender/render_cycles.py -- \
  --spec projects/colorway-studio/blender/example-render-brief.json \
  --samples 96 --width 1800 --height 1200 --out brandkicks-campaign.png
```

To render a preset without JSON:

```bash
blender --background --threads 4 --python projects/colorway-studio/blender/render_cycles.py -- \
  --shoe runner --scene winter --brand spotify --treatment statement \
  --samples 64 --width 1600 --height 1100 --out brandkicks-winter.png
```

Both commands require the project's imported GLB files and scene HDRIs. These are versioned in the feature branch.

## GitHub Actions render

`.github/workflows/brandkicks-cycles.yml` installs Blender, renders a **CPU preview** on pushes that affect the Blender script/workflow, validates the PNG, and uploads the output image and manifest as workflow artifacts. Its **Run workflow** form also supports selecting shoe, winter/studio, brand, treatment and preview/final quality.

The workflow is **not** a public web rendering API. GitHub Pages cannot safely run Blender or hold GitHub API credentials. A future authenticated render service would take the downloaded JSON and return a completed image to the browser, using a queue for longer photorealistic jobs and respecting quotas.

## Design benchmark and honest limitations

The submitted Vans Half Cab snow photograph is a **quality reference only**, not an image copied or distributed. This is a bespoke product render, not a photo of manufactured shoes. Current sneaker geometry/materials are much better than the earlier low-poly prototype, but still have a limit. The winter set has genuine shadowing, soft snow relief and icy grain. The snow contact is an approximate physical depression rather than a physically simulated footstep or deformable fabric. It needs visually inspected Cycles examples and performance/quality evaluation before we call it an achieved high-end photo look.

## Attribution

- Higher-detail sneaker models by vinish.dev (CC BY 4.0), modified neutral colorways: https://vinish.dev/free-3d-models/shoes
- Winter HDRI `snow_field_2` and studio HDRI `photo_studio_01` from Poly Haven (CC0): https://polyhaven.com
- Browser-composite winter background licensed through Unsplash, separate from the Cycles set.

## Quality gate

- [ ] Headless Blender output is a valid PNG and produces a reproducible JSON manifest.
- [ ] Verify no floating shoe, inverted orientation, missing UV textures or clipping.
- [ ] Compare real Cycles output with reference at full resolution, especially snow-to-sole integration.
- [ ] Render both models with two different actual brand colorways.
- [ ] Test full-size output and time/memory/cost of CPU and GPU rendering.
- [ ] Build an authenticated job backend before promising instant rendered images from the live site.

No merge until offline physical render quality and the complete v10 configurator are reviewed.
