# The Forge HQ | Approved creative direction handoff

Source: ChatGPT handoff, owner-approved 2026-12-10; transcribed here, not a new decision. Decision IDs and the owner's verbatim approvals are in brand/DECISIONS.md.

Owner approval: December 10, 2026. Repository: `no1owns/ForgeHQ`, baseline `brand/shared-definition`, BRAND.md v0.3.3. Implementation target: existing local-only `brand/portfolio-review` prototype (approximately 84 curated plates, as reported by owner). This document supplies the specifications previously delivered in chat, now approved by the owner. It is not a declaration of implementation completion or launch approval.

## Authority and safeguards

- Read BRAND.md, brand/DECISIONS.md, brand/WORKLOG.md and brand/explorations/website/living-canvas-v1.html and living-canvas-v2-gallery.html. GitHub is the brand authority under CL-017; reconcile against the latest branch before implementing.
- LOGO-003 is locked: use original committed SVG lockups in `brand/design-system/assets/Logo/`; preserve all geometry, dots, arcs and outlined wordmark exactly. No redraw, retype, replacement or new micro-mark. Original Ink lockup on light; Stone lockup on dark. Minimum horizontal width 200px, stacked 140px, mark 24px; clear space per BRAND.md.
- Work privately on the existing prototype; do not restart retrieval or generate substitute client artwork. Do not upload private assets to public GitHub, merge PR #27, deploy, or modify the live site. No such actions are authorized by the approvals below.
- All four application studies are approved specifications, not finished artworks. Schematics in chat were generated layout illustrations, not production art or new logo variants. Use the exact specs below, canonical identity, and real assets. Review implementation visually before release.

## 1. Application studies

**Approved common foundation:** ART-001–008, LOGO-003, CL-006–008, CL-010. Organic geometry, material intelligence, genuine human process, independent arc/dot/line vocabulary, controlled variation, grounded photography, physically inspired formation/rhythm/trace/momentum/stillness. Preserve client colours. No generic simulated craft, shadows, gradients, or fabricated process. One Ember moment per view; square layouts, hairlines, 2px image radius exception. Existing spacing tokens 4/8/16/24/40/64/96px. Use canonical tokens.json; CSS/DTCG derived only.

| Colour token | Hex | Role |
|---|---|---|
| ink | #132029 | Dark surface; light-surface text |
| stone | #D2D3CF | Light surface; dark-surface text |
| ember | #EF6C22 | Rare accent; decorative only on Stone/Stone Light |
| amber | #E8AA4E | Accent text on Ink |
| graphite | #383738 | Secondary text on Stone |
| ash | #AFA9A2 | Secondary text on Ink |
| forge-black | #120C09 | Launch moments only |
| cream | #F3EEE6 | Launch text/paper |
| stone-light | #E6E7E5 | Light raised surface |
| ink-raised | #243038 | Dark raised surface |

Type: Instrument Serif regular/italic display; Hanken Grotesk body/UI; DM Mono capitals labels; Cormorant Garamond outlined wordmark only (never recreate with live type). Canonical editorial sizes 13/16/21/28/38/64/96px, mono 12/14px; application-specific exceptions below. One italic accent phrase per headline per baseline where applicable; exact approved short labels/headlines below take precedence over illustrative samples. Body line-height 1.5, max about 68 characters; protect descenders with 0.16em bottom padding where clipped. Accessible Ink/Graphite meaningful text on light surfaces; test actual foreground/background/control contrast. Use Ink on Ember fills.

### WEB-004 | Website composition | APPROVED

Concept: living canvas. Enter an active creative studio, then an expansive gallery of actual work. Layer display typography over independent graphic canvas; avoid generic split hero.

- Grid 12 desktop / 8 tablet / 4 mobile. Margins 4vw desktop, 5vw mobile. Gutters 24px desktop, 16px mobile.
- Hero min 88svh desktop. Display fluid 96–160px desktop, 56px mobile. Body 16–21px; DM Mono labels 12px. Spacing 24/40/64/96px.
- Ink surface, Stone text, one Ember accent. Canonical horizontal Stone logo. Avoid interference with legibility; remove prototype text shadow.
- Continuous restrained procedural motion, pointer/touch response, progressive work reveals; see section 4.
- Exact hero copy: **Ideas worth making. / Brands worth building.** (second sentence italic); label **Strategy / Design / Technology**; hint **Move or touch the canvas to reshape it.**; work heading **Selected work.**
- Authentic: canonical logo, approved brand narrative, cleared original client artwork. Procedural/generated: canvas arc/dot/line patterns, seeded variation. No simulated handmade texture. Client work must not be replaced by generated imagery.

### ART-009 | Studio poster | APPROVED

Concept: Order and irregularity. Typographic studio manifesto, structured grid interrupted by genuine handmade marks where available; not rustic styling.

- A2 portrait 420 × 594mm; six columns; margins 24mm, gutters 6mm. Instrument Serif display 96–128pt; Hanken Grotesk supporting 16pt; DM Mono labels 10–12pt.
- Stone ground, Ink type, one decorative Ember mark. Upper graphic field, lower large headline and statement, canonical Ink lockup and hairline structure.
- Static print; optional digital trace animation. Exact timing for this optional animation was not separately specified.
- Exact copy: **Precision without perfection.** / **Beauty is not the absence of imperfection. It is the relationship between order and irregularity.** / **The Forge HQ**.
- Authentic: original logo and actual ink drawings, graphite studies or scans if supplied. Procedural/generated: controlled line field for study, explicitly not a handmade scan. Do not invent authentic marks. Public use of the manifesto copy is approved as direction, not permission to deploy.

### ART-010 | Presentation cover | APPROVED

Concept: A disciplined frame. Content leads; a restrained independent arc field establishes character.

- 1920 × 1080 (16:9); 12 columns; 96px margins, 24px gutters. Instrument Serif 96px headline; Hanken Grotesk 28px supporting; DM Mono 14px labels.
- Ink surface; Stone headline; Ash supporting text; decorative Ember mark. Title left, graphic field right, hairline and canonical Stone lockup at foot. Editable text and graphics, not flattened slide screenshot.
- Static default; optional 800ms formation of graphic field.
- Exact copy: **Ideas worth making.** / **An independent creative collective.** / **Strategy / Design / Technology** / **The Forge HQ**. Study label: **01 / Studio introduction**.
- Authentic: canonical logo and brand narrative. Procedural/generated: independent arc composition. No invented client work or stock photography needed.

### ART-011 | Social campaign | APPROVED

Concept: Define. Express. Evolve. Three distinct graphic behaviours across the disciplines.

- 1080 × 1350 primary; 1080 × 1080 and 1080 × 1920 variants. Six columns; 64px margins, 24px gutters. Instrument Serif 128–160px headline, Hanken Grotesk 32px supporting, DM Mono 24px labels. Upper graphic area, lower headline and support, canonical lockup.
- Define: Stone/Ink, line field. Express: Ink/Stone, dot field with one Ember accent. Evolve: Stone Light/Ink, arc field. Optional six-second formation/rhythm/stillness sequence; static versions available.

| Label | Headline | Supporting copy |
|---|---|---|
| 01 / Brand & strategy | Define. | Find what makes you distinct. |
| 02 / Design & experience | Express. | Bring that difference to life. |
| 03 / Systems & innovation | Evolve. | Build for what comes next. |

Campaign caption: Three disciplines. One creative practice. The Forge HQ brings together strategy, design and technology to help brands define, express and evolve.

Authentic: original identity and approved discipline architecture. Procedural/generated: independent line, dot and arc compositions; incorporate genuine source marks if available. Label provenance; do not claim procedural work is handmade.

## 2. Final site copy

### Homepage | APPROVED STR-001–004, COPY-001

# Ideas worth making.
# *Brands worth building.*

The Forge HQ is an independent creative collective connecting strategy, design and technology.

We help organizations define who they are, express what makes them distinct and build the creative foundations that allow them to evolve.

Primary CTA: Explore our work

Secondary CTA: Start a conversation

Positioning immediately below hero or in transition to work. Avoid marketing-heavy intro.

### Disciplines | APPROVED STR-003

**Define**

**Brand & strategy**

Establishing clear identities, narratives and creative direction.

**Express**

**Design & experience**

Bringing brands to life across digital and physical environments.

**Evolve**

**Systems & innovation**

Building adaptable creative systems, tools and experiences.

### Selected work | APPROVED COPY-001

## Selected work

Different challenges. Different expressions. A collection of work spanning brands, experiences and creative systems.

Introduction optional; let artwork lead.

### Case-study template | APPROVED COPY-002 / WEB-005

CLIENT / PROJECT TYPE

# [Project-specific headline]

[One or two sentences describing the creative challenge and what was developed.]

**Role:** [Verified creative contribution and responsibilities]

**Disciplines:** [Applicable Forge HQ disciplines]

**Deliverables:** [Verified project deliverables]

## The challenge
[Context and creative problem.]

## The approach
[Key decisions, creative direction and design rationale.]

## The work
[Curated artwork, meaningful explorations and finished deliverables.]

## Outcome
[Verified outcome or documented deliverable. Omit section if supporting information is unavailable.]

## Next project
[Next cleared project title]

Caption examples (adapt accurately):
- Finished: Environmental graphics for the exhibition space.
- Exploration: Alternate compositions exploring visual rhythm.
- Process: Early studies of the identity system.
- Mockup: Proposed application of the campaign artwork.
- Motion: Storyboard exploring product interaction and transition.

Never publish placeholders or unverified results. Distinguish proposed, produced and deployed work. Do not imply all historical projects were commissioned directly through The Forge HQ. Verify role, collaborators and attribution; use sentence-case headlines.

### About | APPROVED COPY-003

# Good ideas deserve thoughtful execution.

The Forge HQ is an independent creative collective working across strategy, design and technology.

We bring together creative specialists around the needs of each project, combining thoughtful craftsmanship with systems thinking and emerging technology.

Our work spans bespoke creative projects, ongoing collaborations and the development of original products and tools.

We believe the most interesting work happens where different disciplines meet.

*If it's worth making, it's worth forging.*

Approved commercial divisions may appear here if needed: Workshop (projects), Partnerships (ongoing collaboration), Foundry (original products/tools). Do not claim current revenue or established staffing/network. AI is supporting, not the lead proposition. Navigation, pricing and packages not separately approved.

### Contact | APPROVED COPY-004

# Let's make something worth making.

Have a project in mind, an idea to explore or a creative challenge to solve? We'd like to hear about it.

Start a conversation.

Use verified contact address only. If form introduced: name, email, organization (optional), short project description. No invented address, budget threshold or response promise. Form implementation remains subject to CL-014.

## 3. Homepage sequence | APPROVED PORT-001

Relative order is approved; omit any project that fails asset checks rather than insert an empty/blurred placeholder. Verify discipline tags against actual scope. Use one-line captions below. Alternating full-width and offset compositions with enough breathing room.

| # | Tile title | Discipline tags | Caption | Reason / width |
|---|---|---|---|---|
| 01 | Ambient.ai | Express | Brand expression across exhibition and environmental graphics. | Physical scale and immediate impact; lead/full width |
| 02 | Gong | Express / Evolve | Campaigns and creative assets across multiple touchpoints. | Bold colour and versatility; large offset |
| 03 | Still Spring | Define / Express | A thoughtful identity and digital experience for a coaching practice. | Quiet human-scale contrast; large editorial |
| 04 | Apollo | Express / Evolve | A visual experience for GraphQL Summit. | Immersive connected event system; full width |
| 05 | Elation Health | Express / Evolve | Healthcare brand communication across digital and physical channels. | Product storytelling and multichannel range; large offset |
| 06 | Lyft | Express | Creative communication for digital and event experiences. | Recognizable brand, different energy; large editorial |
| 07 | Near Horizons | Define / Express | Visual storytelling for a venture-building proposition. | Strategic narrative and presentation; large offset |
| 08 | Guardant Health | Express | Exhibition graphics and brand applications for healthcare. | Spatial and campaign design; large editorial |
| 09 | Expel | Express / Evolve | A visual system for an event presentation experience. | Extensible presentation system; large offset |
| 10 | Byron | Express | Motion direction and storyboard development for a product explainer. | Exploration, technology and process; closing full width |

### PORT-002 / PORT-003 | APPROVED publication safeguards and clearance

Owner explicitly confirmed on December 10: project-level publication clearance for Ambient.ai, Still Spring, Elation Health, Near Horizons, Expel, Gong, Apollo, Lyft, Guardant Health and Byron. All other projects remain private. **Individual plates still require confidentiality, attribution and visual quality checks. No deployment authorized.** Also verify usage rights, third-party imagery, claims, role, duplication and publication status. Project clearance is not blanket asset clearance or authorization to publicly upload or launch. Maintain private review and a separate public-ready set. Do not publish until expressly authorized.

Prior-source risks (not an inspection of the latest local 84 plates):
- Ambient.ai: earlier booth strong; exclude vendor templates and avoid claiming existing guidelines as original work.
- Gong: earlier campaign strong; product UI may expose personal/confidential info.
- Still Spring: earlier website strong; superseded identity explorations need context or exclusion.
- Apollo: include distinct hidden keynote explorations, preserve panorama ratio, avoid duplication.
- Elation Health: inspect sample patient info, product screens, confidential marketing.
- Lyft: earlier collage contained placeholder text; use finished individual compositions.
- Near Horizons: remove sensitive investment, financial, portfolio material.
- Guardant Health: earlier booth crop weak; use wider better-framed composition.
- Expel: internal presentation strategy/content requires particular care.
- Byron: owner approved earlier styleboard visuals; preproduction, not finished film or original client identity. Exclude any misaligned/clipped slides, unverified security claims or placeholders.

## 4. Interaction and motion

WEB-001/002 and ART-008 approved direction; WEB-003 prototype only. The following exact production specifications are now approved by owner.

### WEB-006 | Scroll reveal
- Desktop artwork begins at 88% scale, 24px below resting position, opacity 65%; interpolate on viewport entry to 100% scale, zero offset, full opacity. Remain settled on exit; no reverse shrink. Animate artwork without clipping or layout shift. Native scrolling, no hijack/snap.
- Rhythm: alternate full width, ~78% and 88% widths; major project gaps 96px or greater. Full-width anchors per approved sequence. Default object-fit contain; explicit intentional crop only if key content and rights preserved. Original proportions and true client colours. Keep captions readable and outside artwork.
- v1/v2 currently use opacity/translate entry, not continuous scale; implement new behaviour privately.

### WEB-007 | Hover, focus, navigation
- Hover: emphasize project link via underline or subtle text movement, no image zoom/crop.
- Keyboard: same information as hover; visible 2px focus ring using semantic focus token (canonical offset 2px). Entire tile links to dedicated case-study route, semantic anchor; no nested controls.
- One tap opens project; no second-tap hover emulation. Optional 200–300ms page fade; no elaborate loader.

### WEB-008 | Hero controls
- Arc / Dot / Line: graphic mode. Variation: adjust density and irregularity. Remix: alternate seeded composition. Pause / Resume: autonomous motion. Work: jump directly to portfolio. Hint: Move or touch the canvas to reshape it.
- Compact editorial control strip, no bulky creative tool UI. Accessible names, pressed states, native range input, minimum 44px interactive targets. Prototype defaults arc / variation 85 / seed 2; exact canvas algorithms in WEB-003 are reference only, not required production code.
- Autonomous motion plus pointer/touch response; headline remains legible and canvas decorative. No logo modification. Pause should actually stop autonomous motion; preserve pause choice throughout session.

### WEB-009 | Scroll palette
- Hero Ink #132029 → portfolio opening Ink Raised #243038 → transition Stone #D2D3CF → later projects Stone Light #E6E7E5 → contact Ink #132029.
- Stone foreground on dark, Ink foreground on light; semantic muted/focus/rule tokens. Switch at safe boundaries; never sacrifice contrast through interpolation. No client image recolour. Forge Black/Cream remain launch-only; replaces v1/v2 experimental expanded surface use.

### WEB-010 | Mobile, reduced motion, performance
- Mobile single-column, full-width projects, no scroll-driven scale-up; compact wrapping hero controls; native vertical touch scrolling; accessible mobile menu (CL-011). Do not require hover. Respect min logo width and headline descenders.
- Reduced motion: static full-scale visible artwork; no entry translation/opacity animation, autonomous canvas motion or pointer-following unless deliberately enabled; manual mode/remix available; immediate navigation and palette changes.
- Stop animation work when hero offscreen or tab hidden; preserve user pause choice. Verify reduced-motion changes, keyboard focus, contrast, mobile layout and performance in browser. No JS failure should hide portfolio content.

### Prototype corrections (approved existing requirements)
Remove hero text shadow; replace v2 remote gallery links with cleared local assets and actual case-study routes (private review first); accessible mobile menu; reconcile foreground tokens with approved palette; replace placeholder dialogs with dedicated routes; use approved WEB-004 type sizing rather than uncontrolled prototype sizes. Keep generic placeholders out of production. Test reduced motion, keyboard, contrast, responsive layouts, image loading, routes and runtime performance. No browser QA completion claimed here.

## 5. Decision register and implementation instructions

All following IDs explicitly approved by owner on December 10, 2026 (first batch approval):

| ID | Approved specification |
|---|---|
| WEB-004 | Website composition |
| ART-009 | Studio poster and public manifesto direction |
| ART-010 | Editable presentation cover |
| ART-011 | Three-part social campaign |
| COPY-001 | Homepage CTAs and selected-work introduction |
| COPY-002 | Case-study copy framework and captions |
| COPY-003 | About copy |
| COPY-004 | Contact copy and proposed form fields |
| PORT-001 | Portfolio sequence, tags and tiles |
| PORT-002 | Portfolio quality and publication safeguards |
| WEB-005 | Case-study structure and routes |
| WEB-006 | Scroll scale and reveal |
| WEB-007 | Tile hover/focus/touch/navigation |
| WEB-008 | Hero control set |
| WEB-009 | Scroll palette |
| WEB-010 | Responsive and reduced-motion behavior |
| PORT-003 | Subsequent owner confirmation of ten project-level clearances, subject to individual asset review; no deployment |

Owner's exact first approval: “I approve the following Forge HQ proposals: WEB-004, ART-009, ART-010, ART-011, COPY-001, COPY-002, COPY-003, COPY-004, PORT-001, PORT-002, WEB-005, WEB-006, WEB-007, WEB-008, WEB-009, WEB-010. All unselected proposals remain pending. LOGO-003 remains unchanged. This approval does not authorize publication, deployment or PR merge.”

Owner's exact second approval: “I confirm project-level publication clearance for: Ambient.ai, Still Spring, Elation Health, Near Horizons, Expel, Gong, Apollo, Lyft, Guardant Health, Byron. All other projects remain private. Individual plates still require confidentiality, attribution and visual quality checks. No deployment authorized.”

Still open: CL-005 live-site implementation authorization; CL-012 individual imagery/publication rights; CL-014 missing components (forms/footer/slides etc.); CL-016 derived token exports/compatibility tests (architecture approved); WEB-003 prototype validation/production readiness. Foundry generator product commitment, new navigation/service packages/pricing and other unspecified decisions remain pending. No new logo work. No launch, public upload or merge.

Claude: record approvals in DECISIONS.md, reflect approved specifications in BRAND.md (or linked handoff), record base ref/SHA and changes in WORKLOG.md. Keep history; do not silently expand approvals. Implement in existing private portfolio review environment. Use existing curated plates and assess actual current renders against section 3; do not redo retrieval. Build four editable/reusable application examples. Prepare separate cleared derivative set; report exclusions, reasons, deviations, tests, and any unresolved decisions. Only ask for owner input where necessary. No live modifications.

## Source verification and limitations

The December 10 chat handoff read these five files directly from `brand/shared-definition` (blob SHA prefixes): BRAND.md `40cf5a8`; brand/DECISIONS.md `b80f92f`; brand/WORKLOG.md `83968a6`; brand/explorations/website/living-canvas-v1.html `ddfc388`; living-canvas-v2-gallery.html `e83f594`. These are blob identifiers, not branch head commit IDs. Check latest before edits. This file transcribes approved specifications and owner approvals from chat; no new creative decision is being granted. The local 84-plate prototype was not accessible to ChatGPT. Earlier source review flags are not a fresh QA of it. No implementation, repository mutation or asset transfer was performed in creating this file. Schematics have been translated into textual layout instructions rather than embedded as artwork; use the canonical identity, not the illustrative logo placement labels.
