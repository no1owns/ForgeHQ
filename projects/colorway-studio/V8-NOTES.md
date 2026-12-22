# BrandKicks v8 | Studio-first brand explorer

**Branch:** `feature/brandkicks-v8-studio`. Not merged to main.

## Creative direction
BrandKicks is a footwear branding experiment from Forge HQ. Working headline: **Kick your brand into gear.** Instead of a dark lime/green dashboard, the new interface uses a warm neutral photo-studio aesthetic: off-white sweep, gray material panels, dark ink typography, restrained controls, and an uninterrupted 3D product stage.

## User journey
1. Choose a recognizable example company in visible brand cards at the top of the page: Figma, Spotify, Slack, Stripe, Adobe, Notion, Salesforce, or Your Brand.
2. A real model material palette applies to the performance runner. Three curated choices are accessible directly below the 3D product: **Signature / Understated / Expressive**. These map to the existing Balanced / Tonal / Statement recipes.
3. Use standard orbit, zoom, and front/side/top camera controls to inspect. Shoe selection remains available; lifestyle model is view-only because its GLB has just one mesh and material. Selecting a colorway from this state switches back to the recolorable runner.
4. After a colorway is applied and the 3D model loads, the **Create studio mockup** action becomes available. It captures the actual current model render and displays it on alternate background setups: Seamless, Editorial or Contrast. PNG export composites the captured 3D rendering with the chosen background.

## Boundaries and disclosures
- The mockup is a **3D-rendered studio composite**, not a generative photorealistic image or an actual product photograph. Its quality depends on the actual GLB, lighting and camera.
- Brand colors are illustrative examples, not certified current brand identities or endorsements. No official corporate logos are included.
- Nike / Adidas branded silhouettes are not provided. The existing two models are generic and CC0.
- The lifestyle sneaker is not fully recolorable until a mesh/material-segmented asset is available.
- Brand guideline ingestion, websites, design tokens and Figma integrations are future milestones, not part of v8.
- Does not replace the 3D models with AI-generated footwear imagery.
- Advanced controls remain available under a collapsible section.

## Acceptance criteria
- Brand cards switch the internal palette and update the actual runner.
- All three creative treatments apply and update material color.
- Desktop and mobile layouts prioritize the shoe above fine-tuning controls.
- The sneaker remains usable with six views, drag/zoom, and reset.
- Studio mockup is unavailable before a colorway is applied / model loaded.
- PNG capture is reliable or gives an explicit limitation, never a misleading completed export.
- Existing global site navigation and other ForgeHQ projects are unchanged.
- Mobile/desktop screenshots and actual 3D render inspected before approval and merge.

## Next milestones
- Brand-system input: website, PDF, token JSON or Figma import, extract with explicit confirmation.
- Company logo projection onto correctly UV mapped parts.
- A higher quality segmented lifestyle low-top model.
- Physical-realism improvements to studio environment (calibrated HDRI, reliable shadow catcher, color management).
