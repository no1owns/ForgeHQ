# The Forge HQ | Shared brand definition
Version: 0.3.4 · Baseline: 2026-12-10 · Status: owner-approved GitHub authority; website and applications specified, private prototype only
Source: Claude design-system export dated 2026-12-08. This is a readable baseline, not a replacement for its implementation files. GitHub is the authoritative brand source per CL-017. Until PR #27 is merged, use brand/shared-definition; after an owner-approved merge use the approved main revision. This file and the decision log govern creative decisions; [detailed guidelines](brand/design-system/README.md) and [canonical tokens](brand/design-system/tokens.json) provide implementation detail. Approved decisions take precedence over legacy snapshot wording. See [decisions](brand/DECISIONS.md) and [workflow](brand/WORKFLOW.md).

## Identity and audience
- Name: The Forge HQ, in full everywhere.
- Category: independent multidisciplinary creative collective connecting strategy, design and technology.
- Audience: a mix of founders, growth-stage and established organizations, creative agencies, independent businesses and creative teams. The original founder-first hierarchy is superseded by the owner's mixed-client direction.
- Primary statement: **Ideas worth making. Brands worth building.**
- Brand philosophy: **If it's worth making, it's worth forging.**
- AI is a supporting differentiator, not the primary proposition.
- Operating model: hybrid core creative leadership and a flexible network of specialists. Do not imply a staffed team or established partner network without verification.

## Approved brand narrative
The Forge HQ is an independent creative collective connecting strategy, design and technology.

We help organizations define who they are, express what makes them distinct and build the creative foundations that allow them to evolve.

Our practice brings together three complementary disciplines:

- **Brand & strategy (Define):** Establishing clear identities, narratives and creative direction.
- **Design & experience (Express):** Bringing brands to life across digital and physical environments.
- **Systems & innovation (Evolve):** Building adaptable creative systems, tools and experiences.

We bring together creative specialists around the needs of each project, combining thoughtful craftsmanship with systems thinking and emerging technology.

Our work spans bespoke projects, ongoing creative partnerships and the development of original products and tools.

If it's worth making, it's worth forging.

## Approved commercial architecture
| Division | Function | Revenue model |
| --- | --- | --- |
| Workshop | Bespoke creative projects | Project fees |
| Partnerships | Ongoing creative collaboration | Retainers |
| Foundry | Original products, tools and experiments | Sales, subscriptions and licensing |

These are divisions of one collective, not separate brands. Revenue models describe intended offerings, not claims of current revenue. Website navigation, individual service packages and pricing remain unapproved.
- Voice: short declarative sentences, concrete nouns, sentence case, no hype, exclamation marks or emoji. Capitals for labels and wordmark. Existing examples are illustrative copy, not verified business facts.

## Creative philosophy: Precision without perfection

Beauty is not the absence of imperfection. It is the relationship between order and irregularity.

Pi (π), an irrational number with a non-terminating, non-repeating decimal expansion, is a conceptual reference: mathematical precision does not require a neat or finite representation. This is a design philosophy, not a literal logo or visual motif.

- Organic geometry: structure without rigid uniformity.
- Human craftsmanship: skill without erasing individuality; preserve evidence of the hand.
- Material honesty: celebrate the inherent qualities of the medium; avoid simulated craft presented as genuine.
- Intentional imperfection: character rather than carelessness; precision, accessibility and quality still matter.
- Continuous evolution: creative work can always develop further.

Balance disciplined typography and layout with expressive, tactile and human-made elements. Resist generic synthetic aesthetics and gratuitously unrealistic or unachievable imagery. Hyperrealism achieved through human observation, skill and craft is welcome; deliberate surrealism and abstraction are not excluded. AI supports creative exploration and production, but human intention and judgment lead. Do not misrepresent generated work as handmade.

This is an internal art-direction principle, not a replacement for approved public brand messaging. The original logo remains unchanged (LOGO-003). Specific photography, illustration, texture and motion treatments require further review.

## Approved art direction

The following principles operationalize Precision without perfection (ART-001). They apply across digital, physical and motion applications.

### Visual territories
- **Organic geometry (ART-002):** Precise underlying structures with imperfect execution; repetition, variation, irregular curves, organic spacing and subtle deviations.
- **Material intelligence (ART-003):** Preserve authentic physical qualities of paper, graphite, ink, glass, metal, fabric and other materials through photography, scanning or reproduction.
- **Human process (ART-004):** Celebrate sketches, working materials, experiments, iterations and the decisions behind finished work. Show genuine process, not fabricated evidence.

### Graphic vocabulary and variation
- **Arc, dot and line (ART-005):** Arcs suggest continuity and evolution; dots individuality and connection; lines structure and rhythm. Use these as independent graphic primitives, not alterations of the approved original logo. Existing logo-derived motif constraints remain in force.
- **Controlled variation (ART-006):** Combine digitized handmade source elements with controlled procedural variation in density, spacing and irregularity. Maintain recognizable relationships to the identity. Procedural studies are not themselves handmade artwork; document source provenance. A dedicated generator is a potential future Foundry tool, not an approved implementation or product commitment.

### Photography and illustration
- **Grounded photography and achievable hyperrealism (ART-007):** Prioritize believable lighting, physical surfaces, authentic environments, individual human expression and material detail. Welcome extraordinary realism achieved through craft and observation. Prefer original photography, scanned materials and commissioned artwork where practical. Deliberate surrealism and abstraction remain valid; avoid gratuitously impossible imagery and generic synthetic effects. Do not misrepresent generated assets as human-made.
- Reference imagery is inspiration only; obtain usage rights before publishing. Specific images, textures and illustration assets remain subject to review.

### Motion
- **Physically inspired motion (ART-008):** Formation (elements assemble), rhythm (repetition with subtle variation), trace (reveal construction), momentum (natural acceleration and deceleration), and stillness (allow compositions to settle). Avoid gratuitous floating objects, morphing and effects. Specific motion assets, timing, easing and implementation remain subject to review; respect reduced-motion preferences.

Apply these territories selectively, balancing a disciplined editorial structure with expressive human character. No change to approved logo, palette, typography or public messaging. Illustrative studies and third-party references are not approved production assets.

## Colour
Ink and Stone are the main surfaces; Ember is a rare spark, never a large surface.

| Token | Hex | Role |
| --- | --- | --- |
| ink | #132029 | Dark ground; light-theme text |
| stone | #D2D3CF | Light ground; dark-theme text |
| ember | #EF6C22 | Exact brand accent |
| amber | #E8AA4E | Accent text on ink |
| graphite | #383738 | Secondary text on stone |
| ash | #AFA9A2 | Secondary text on ink |
| forge-black | #120C09 | Launch moments only |
| cream | #F3EEE6 | Launch text/paper |
| stone-light | #E6E7E5 | Approved light raised surface |
| ink-raised | #243038 | Approved dark raised surface |

Use semantic tokens for surfaces, inverse surfaces, text, muted text, accent, rules and focus. Preserve the existing token names. Exact Ember is retained. On Stone and Stone Light, Ember is decorative only; meaningful text, including italic headline accents and link hover, must use accessible Ink or Graphite, including inverse Stone hero surfaces. The previous 64px exception is superseded. Amber remains accent text on Ink; Ember may be used on dark grounds only when actual contrast passes for its intended use. Use Ink text on Ember fills. Verify text, controls and focus contrast on actual backgrounds. Implementation pending.

## Typography
- Instrument Serif regular/italic: display.
- Hanken Grotesk: body and UI.
- DM Mono capitals: labels; existing rule uses dash or numbered prefix.
- Cormorant Garamond 400 capitals, tracking 0.12em: outlined wordmark.
- Editorial scale: 13, 16, 21, 28, 38, 64, 96 px; mono labels 12 and 14 px.
- Responsive display XL/L/M: 56/40/28 px below 640px. Body 1.5 line height, max approximately 68 characters per line. Preserve 0.16em bottom padding for clipped display containers.
- Existing rule: one italic accent phrase per headline. Flexibility is a proposal, not yet approved.

## Logo and graphic language
Stacked and horizontal single-ink lockups; mark alone for favicon/avatar. Use ink on light surfaces and stone on dark. Minimum widths: stacked 140px, horizontal 200px, mark 24px. Clear space: 1/9 stacked width or 1/3 horizontal height. Never stretch, recolour to ember, add effects, or retype wordmark. Existing mark is traced from a hand-drawn raster. Owner rejected Trail v1 and directed retention of the original mark (LOGO-003, 2026-12-08). Preserve the existing hand-drawn arcs, original dot arrangement and outlined wordmark exactly as committed in [canonical logo assets](brand/design-system/assets/Logo/). Trail, Spark and Orbit are closed explorations, not production options. Do not redraw, simplify, alter or replace the logo unless the owner explicitly reopens this decision.
Motif: concentric hook arcs and dot cluster; retain stroke rhythm, maximum three arcs; no ember recolouring. No established icon set.

## Composition
Editorial square layouts, hairline rules, no shadows or gradients. Spacing tokens: 4, 8, 16, 24, 40, 64, 96 px. Radius: 0 default, 2px image exception, round for dots/pills. One ember moment per view.
Existing hero rule: oversized cropped mark on inverse slab, once per page. Existing work rule: true-colour Plates with mat, caption, title; 4:5 identity/print, 4:3 product/launch, 1:1 mark/type; maximum five per view. Never obscure client work or key text. Plate defaults to contain; intentional crop is an explicit opt-in, subject to preserving key content and usage rights. Other flexible hero/plate layouts remain proposed.
Photography, process imagery and motion follow the approved art-direction principles above; specific assets and video treatments remain open. Do not ship generic placeholder art.

## Digital components
Existing export: Button, Link, Eyebrow, Headline, Panel, SiteHeader, Plate, Hero; React 18 browser bundle plus CSS. Logo and TypeScale are documented. Forms, footer and slides are missing. No Figma library exists in the supplied baseline. SiteHeader requires accessible mobile navigation instead of hiding links. Canonical values live in brand/design-system/tokens.json in the existing list format. Generate CSS and DTCG-compatible exports from that file; do not independently edit derived copies. Export tooling and compatibility tests are pending. Update legacy sample copy to the approved strategy v0.2; detailed guidelines are linked rather than duplicated. These are approved requirements, not completed implementation.

## Portfolio and assets
Publish only client work with confirmed public usage rights and accurate authorship. Do not invent client names, prices, outcomes or contacts. Preserve original client colours and content. NAS is archival, not a critical-path dependency; use approved lightweight previews and optimized web derivatives. Keep private asset pointers and confidential files outside this public repository.

## Approved applications and website specification (v0.3.4)
Recorded 2026-12-10 from the owner-approved creative direction handoff (`brand/CREATIVE-DIRECTION.md`); approval IDs and the owner's verbatim approvals are in brand/DECISIONS.md (WEB-004 to WEB-010, ART-009 to ART-011, COPY-001 to COPY-004, PORT-001 to PORT-003). The handoff holds the full specifications; this section summarises them and does not replace them.
- Website: living canvas hero on Ink with exact copy "Ideas worth making. Brands worth building." (second sentence italic), label "Strategy / Design / Technology", then "Selected work." Scroll palette Ink, Ink Raised, Stone, Stone Light, Ink with contrast-safe discrete switches. Reveal 88% scale, 24px offset, 65% opacity to settled, desktop only; reduced motion shows static plates.
- Portfolio sequence (PORT-001): Ambient.ai, Gong, Still Spring, Apollo, Elation Health, Lyft, Near Horizons, Guardant Health, Expel, Byron. Publication is gated by project clearance (PORT-003) and per-plate checks.
- Applications: studio poster (A2), presentation cover (1920 x 1080), three-part social campaign (Define, Express, Evolve), each from canonical tokens, type and lockups. Procedural graphics must be labelled as procedural, never as handmade.
- Status: specified and built only as private review studies. Not launched, not published, not merged. LOGO-003 stands: original lockups only.

## Scope
Website is the first application. Future proposals include presentation, document, campaign, social, paid media, email, print, motion, Figma/Canva libraries and agent interoperability. These are not completed capabilities.
