# The Forge HQ agent entry point
Read [BRAND.md](BRAND.md), [decision log](brand/DECISIONS.md), [workflow](brand/WORKFLOW.md), and [worklog](brand/WORKLOG.md) before brand-related work. Use the latest approved GitHub revision; GitHub authority is approved (CL-017); use brand/shared-definition until PR #27 is explicitly merged, then the approved main revision. Do not treat proposals as approvals. Both agents may propose updates via branches/PRs; owner approval is required for brand decisions and merges. No confidential assets or live deployment without separate approval. Read only relevant additional files.

# The Forge HQ: agent instructions

Read this before adding or editing anything under `work/` (the portfolio at theforgehq.com/work). Keep changes small, work on a topic branch, and open a PR. Do not merge, deploy or change live pages without owner approval.

## Where things live

- `work/projects.json`: per project, its slug, title, discipline and media (`id`, `src`, `width`, `height`, `fit`, `caption`, `alt`, `release`).
- `work/case-data.json`: per project, the reviewed plates (`id`, `status` pass or omit, `kind`, `caption`) and the cover.
- `work/sequence.json`: homepage order, tile title, discipline tags, one-line caption, layout.
- `work/assets/<slug>/`: web images. Name files `<slug>-NNN.webp` (zero-padded, next free number). Keep the three data files in sync.

## Voice

Short, descriptive and concrete. Sentence case, no hype, no exclamation marks, no emoji. Write the name as "The Forge HQ". Describe what was made and what the image shows. Do not praise it.

- **Project description:** one or two short sentences: the creative challenge, then what was made.
- **Caption:** one short descriptive sentence per image, naming what is shown. Example: "Exhibition booth, 3D rendering, front view."
- **Kind:** exactly one of Finished, Exploration, Mockup, Process, Motion. Never present an exploration or mockup as finished work.
- **Alt text:** client name, a colon, then what is visible (for example "Ambient.ai: 3D booth rendering"). It is a description, not a slogan.
- **Disciplines:** tag with Define (brand and strategy), Express (design and experience), Evolve (systems and innovation), and only for work actually done.

## Facts and sources

- Copy may be adapted from the Figma file "No1Owns Pitch Deck" (https://www.figma.com/design/tNcUWZg5kkshK9uKRegT8g/No1Owns-Pitch-Deck?node-id=0-1). Always rewrite it into the voice above; never paste it verbatim.
- Do not invent clients, roles, collaborators, metrics, outcomes or dates. If it is not in a source the owner provided, leave it out or ask.
- Do not imply every project was commissioned directly through The Forge HQ. Credit collaborators and other authors accurately.

## Publishing rules

- Public projects: Ambient.ai, Gong, Still Spring, Apollo, Elation Health, Lyft, Near Horizons, Guardant Health, Expel, Byron. Every other project stays private. Adding a new client needs owner approval.
- Clearing a project does not clear its images. Check each image for: confidential or personal data (real names, patient, customer or investor information), correct attribution, third-party imagery rights, placeholder text, and visual quality.
- Set `status` to `omit` for repeats and for images that fail a check. Do not delete the entry.
- Show work in true colour at its original proportions. Use `fit: contain`; crop only on explicit owner request. No filters, tints, overlays or generated substitutes.
- Images: `.webp`, up to 1920px wide. No private originals, NAS paths or credentials in the repo.

## Brand

Brand decisions (logo, palette, type, voice) are made by the owner. Never alter or redraw the logo. If `BRAND.md` exists in the repo, read it first. Do not treat proposals as approvals; ask when a rule is unclear.
