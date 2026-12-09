# The Forge HQ | Shared brand definition
Version: 0.2.0 · Baseline: 2026-12-08 · Status: proposed GitHub adoption
Source: Claude design-system export dated 2026-12-08. This is a readable baseline, not a replacement for its implementation files. Upon owner approval of this migration, this file governs shared brand decisions; until then Claude's existing artifact remains authoritative. See [decisions](brand/DECISIONS.md) and [workflow](brand/WORKFLOW.md).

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
| stone-light | #E6E7E5 | Proposed light raised surface |
| ink-raised | #243038 | Proposed dark raised surface |

Use semantic tokens for surfaces, inverse surfaces, text, muted text, accent, rules and focus. Preserve the existing token names. Exact ember on stone is an existing creative decision but fails accessible text contrast even at large sizes; flag as unresolved, and do not ship inaccessible meaningful text. Do not silently substitute a colour. Use ink text on ember fills. Verify contrast on actual backgrounds.

## Typography
- Instrument Serif regular/italic: display.
- Hanken Grotesk: body and UI.
- DM Mono capitals: labels; existing rule uses dash or numbered prefix.
- Cormorant Garamond 400 capitals, tracking 0.12em: outlined wordmark.
- Editorial scale: 13, 16, 21, 28, 38, 64, 96 px; mono labels 12 and 14 px.
- Responsive display XL/L/M: 56/40/28 px below 640px. Body 1.5 line height, max approximately 68 characters per line. Preserve 0.16em bottom padding for clipped display containers.
- Existing rule: one italic accent phrase per headline. Flexibility is a proposal, not yet approved.

## Logo and graphic language
Stacked and horizontal single-ink lockups; mark alone for favicon/avatar. Use ink on light surfaces and stone on dark. Minimum widths: stacked 140px, horizontal 200px, mark 24px. Clear space: 1/9 stacked width or 1/3 horizontal height. Never stretch, recolour to ember, add effects, or retype wordmark. Existing mark is traced from a hand-drawn raster; final dot-cluster direction is pending. Three alternatives A trail, B spark (Claude recommendation), C orbit. Do not select automatically.
Motif: concentric hook arcs and dot cluster; retain stroke rhythm, maximum three arcs; no ember recolouring. No established icon set.

## Composition
Editorial square layouts, hairline rules, no shadows or gradients. Spacing tokens: 4, 8, 16, 24, 40, 64, 96 px. Radius: 0 default, 2px image exception, round for dots/pills. One ember moment per view.
Existing hero rule: oversized cropped mark on inverse slab, once per page. Existing work rule: true-colour Plates with mat, caption, title; 4:5 identity/print, 4:3 product/launch, 1:1 mark/type; maximum five per view. Never obscure client work or key text. More flexible hero/plate layouts are proposed, not approved.
Photography, process imagery, video and motion direction remain open. Do not ship generic placeholder art.

## Digital components
Existing export: Button, Link, Eyebrow, Headline, Panel, SiteHeader, Plate, Hero; React 18 browser bundle plus CSS. Logo and TypeScale are documented. Forms, footer and slides are missing. No Figma library exists in the supplied baseline. Existing custom tokens.json and generated tokens.css should be retained until interoperability migration is validated. DTCG export is proposed, not completed.

## Portfolio and assets
Publish only client work with confirmed public usage rights and accurate authorship. Do not invent client names, prices, outcomes or contacts. Preserve original client colours and content. NAS is archival, not a critical-path dependency; use approved lightweight previews and optimized web derivatives. Keep private asset pointers and confidential files outside this public repository.

## Scope
Website is the first application. Future proposals include presentation, document, campaign, social, paid media, email, print, motion, Figma/Canva libraries and agent interoperability. These are not completed capabilities.
