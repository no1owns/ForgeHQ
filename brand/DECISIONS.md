# Brand decision log
Baseline imported from Claude export, 2026-12-08. Status terms: settled (recorded as such in source), proposed (not approved), open, implementation issue. Owner approval is required for new brand decisions.

## Settled in source
- Full name; original founder-first audience hierarchy (superseded by STR-001 below).
- Ink/Stone lead, exact Ember accent; Amber accent text on Ink.
- Exact Ember on Stone was selected over a darker option; text exception superseded by approved CL-006/007 below.
- Cormorant Garamond wordmark; stacked/horizontal lockups.
- Instrument Serif, Hanken Grotesk, DM Mono; editorial scale.
- Mark-led hero; true-colour public client work in Plates.
- Sentence case, italic accent phrase, mono labels, square layouts, hairlines, no shadows, one ember moment, display descender protection.

## Proposed in source (subsequently approved)
- stone-light #E6E7E5; ink-raised #243038 (CL-008).

## Open from source
- Final mark: A Trail / B Spark / C Orbit are concept names only; no artwork found. Exploration approved; selection pending.
- Real case-study Plates; photography/video direction; forms/footer/slides; placeholder facts; Figma library.

## ChatGPT audit proposals (not approved)
- Accessible accent treatment; preserve exact Ember for decorative use.
- Mobile navigation; Plate contain default with intentional crop option; portable previews; consistent logo paths.
- DTCG-compatible token export; flexible hero/plate variants; optional italic accent; broader positioning narrative (resolved by STR-001 through STR-004 below).
- Shared GitHub authority and workflow; lightweight asset catalogue; NAS archival approach; cross-channel extensions.

## Change entry format
Date | ID | status | decision | rationale | owner approval reference | affected files | author/agent.
Never promote proposed to settled without explicit owner approval. Keep previous decisions traceable through Git history.

## Owner-approved strategy | 2026-12-08
Approval reference: owner discovery answers, refinement selections and explicit confirmation of hybrid division names, three disciplines and consolidated narrative in ChatGPT on 2026-12-08.
- STR-001 | Settled | Independent multidisciplinary creative collective; mixed client audience; hybrid operating model; AI as supporting differentiator. Rationale: accommodate varied client needs and creative practices without becoming an AI-first consultancy.
- STR-002 | Settled | Primary statement: Ideas worth making. Brands worth building. Philosophy: If it's worth making, it's worth forging.
- STR-003 | Settled | Brand & strategy, Design & experience, Systems & innovation (Define / Express / Evolve). Rationale: consolidate six proposed practices into three complementary disciplines.
- STR-004 | Settled | Workshop / Partnerships / Foundry; project fees / retainers / original product sales, subscriptions and licensing. Rationale: combine distinctive craft language with clear commercial meaning.
Affected file: BRAND.md. Recorded by ChatGPT. These approvals do not approve website navigation, logo alternatives, new visual rules, production deployment or migration/merge of PR #27.

## Claude reconciliation | 2026-12-08 | proposals, not approvals
Compared BRAND.md v0.2.0 (branch `brand/shared-definition` @ 96f7adf) with the design system snapshot committed at `brand/design-system/` (artifact version 1796780201-37ea; provenance in `brand/design-system/SOURCE.md`). Existing artwork and approved decisions are untouched. Historical reconciliation findings below are preserved; see subsequent owner approvals for current status. Contrast ratios computed from WCAG 2.x relative luminance. Format: ID | status | finding | proposal | affected files.

### A. Conflicts with approved strategy (STR-001 to STR-004)
- CL-001 | conflict | Artifact README says "Speak first to founders" and its Cover and README voice samples say "Identities worth keeping, for founders worth backing". STR-001 settles a mixed audience and the primary statement "Ideas worth making. Brands worth building." | Rewrite audience line and samples to STR-001/002 once the owner approves the wording; keep "If it's worth making, it's worth forging." (already in README). | design-system/README.md, components/Cover/preview.html
- CL-002 | conflict | Artifact headline samples and previews use "Six capabilities, one studio practice" and Panel titles Brand strategy / Visual identity / Design systems. STR-003 settles three disciplines (Define / Express / Evolve) and STR-004 the Workshop / Partnerships / Foundry divisions. The artifact has no component or copy for either. | Replace samples with approved terms; add division and discipline patterns only after owner approval. Website navigation and packages stay unapproved. | README.md, Headline, Panel, TypeScale previews
- CL-003 | conflict | Artifact README opens "A system for a small studio that makes identities worth keeping" and calls the studio "small". BRAND.md: independent multidisciplinary creative collective; do not imply a staffed team or partner network. | Reword with the approved narrative. | design-system/README.md
- CL-004 | superseded | My earlier website brief and copy drafts (not in this repo) used "ForgeHQ", a different palette and fonts, and a CMO-at-Series A-C audience. They conflict with the name, tokens, STR-001 and the three-discipline narrative. | Treat as superseded; reuse only verified facts (client roster, work types, scopes) after rights and accuracy checks. Rewrite copy against BRAND.md v0.2 before any build. | none in repo
- CL-005 | conflict | Live site uses "ForgeHQ", near-black #0a0a0a, amber #F59E0B and orange #EA580C, and Afacad Flux; none match the design system or BRAND.md. | Separate owner-approved implementation task. Not started. | live site (read only)

### B. Contrast and accessibility (BRAND.md: flag unresolved, do not silently substitute)
- CL-006 | implementation issue | Exact Ember #EF6C22 on Stone #D2D3CF is 2.04:1 (on stone-light 2.48:1), below even 3:1. It appears in three places: `accent-text` in the Stone theme; `accent-text-inverse` in the Ink theme (hero slab is Stone); and hover on links. Ember on Ink is 5.4:1 and passes; Amber on Ink 8.13:1; Ink on Stone 11.02:1; Graphite on Stone 7.88:1; Ash on Ink 7.12:1; Ember on ink-raised 4.40:1 (large text only). The artifact already notes "display sizes only (64px and up), by choice". | Owner decision: (1) keep exact Ember for marks, rules, fills and Ink grounds, and use Ink or Graphite for meaningful text on Stone, or (2) keep the exception, limited to decorative 64px+ words on Stone. Exact Ember is not changed in either option. | tokens.json, bundle.css
- CL-007 | implementation issue | The 64px+ rule is not enforced: `.fh-headline em` uses `accent-text` at every size, and the Headline (m, 38px) and TypeScale previews show it at 38px. | Enforce in the component or document as a decision under CL-006. | components/bundle.css, Headline and TypeScale previews
- CL-008 | implementation issue | stone-light and ink-raised are proposed raised surfaces used by Panel and Plate mats; text and logo pairs are valid (documented), but the tints are not approved. | Approve or revise; no change made. | tokens.json

### C. Implementation issues (artifact vs its own rules)
- CL-009 | open | Owner constraint recorded in memory but not in BRAND.md: keep the hand-drawn feel, and refine the dot cluster so it does not read as a religious cross. Artifact README and the Cover preview still describe a "cross of dots". | Record in BRAND.md Logo section on approval; reword the README motif text. Applies to the current mark and any candidate. | BRAND.md, design-system/README.md, Cover preview
- CL-010 | implementation issue | Plate uses `object-fit: cover` while README and the Plate guide say never crop client work or key text. | Default to `contain` on the mat, with `cover` as an explicit option. | components/bundle.css, Plate
- CL-011 | implementation issue | SiteHeader hides navigation at 720px and below and swaps to the mark; no menu replaces it. | Add a menu control in the square, hairline style. | SiteHeader, bundle.css
- CL-012 | open | The Plate previews and Hero preview use generic placeholder art, which the README says must never ship. Real case-study imagery needs confirmed public usage rights. | Keep placeholders out of production; source real Plates after approval. | Plate and Hero previews

### D. Present in the artifact, missing from BRAND.md v0.2
- CL-013 | proposed | Not recorded in BRAND.md: focus ring (2px solid, 2px offset, `focus` token); hairline `rule` colour at about 22% alpha; hover and disabled rules; text-muted ratios; Eyebrow forms (em dash, number, optional dot); Roman-numeral years and lot numbers on covers only; "never set the wordmark alone"; wordmark 22px style; forge-black launch palette limited to cream, ember, amber and ash; the Eyebrow dot counts as the view's one ember moment. | Do not copy into BRAND.md. Link BRAND.md to `brand/design-system/README.md` and `tokens.json` as the detailed source.
- CL-014 | open | Missing in both: forms, footer, slides, case-study page; photography, process and video direction; Figma library. No change.

### E. Logo alternatives
- CL-015 | open | BRAND.md names A trail, B spark and C orbit. No artwork for any exists in the artifact or session files, so `brand/explorations/logo/` holds a comparison sheet of the existing mark and lockups with empty slots. No concept was generated and none is selected. | Owner or ChatGPT supplies artwork if it exists; selection stays with the owner. | explorations/logo/

### F. Tokens and process
- CL-016 | open | Token source: the artifact's `tokens.json` uses a list format its page can read; DTCG map format would not load there. BRAND.md retains `tokens.json` and generated `tokens.css` until interoperability is validated. `tokens.css` is generated and absent from the snapshot. | Keep `design-system/tokens.json` as canonical on approval; produce DTCG as a derived export (`projects/brand-system-studio` can export; Figma and Tokens Studio compatibility untested).
- CL-017 | proposed | Authority: until the owner approves migration, the artifact is authoritative and the repo copy is a snapshot (SOURCE.md). Future brand sessions read BRAND.md, this log and the worklog first; read `brand/design-system/` only for tokens or components, and record base branch and SHA.
- Reconciled from earlier PR: the earlier draft PR #28 held an older reconciliation; this section replaces it.

## Owner-approved reconciliation decisions | 2026-12-08
Approval reference: explicit ChatGPT batch approval of all nine presented decision groups on 2026-12-08. Recorded by ChatGPT. These entries supersede historical proposals above; approval is not implementation.
- CL-001–004 | Approved | Update legacy copy and samples to strategy v0.2; supersede earlier audience/positioning drafts; reuse only verified facts. 
- CL-006–007 | Approved | Keep exact Ember; decorative only on Stone/Stone Light. Use accessible Ink/Graphite for meaningful text, including inverse hero and hover. Remove 64px text exception; validate actual contrast.
- CL-008 | Approved | Stone Light #E6E7E5 and Ink Raised #243038.
- CL-009 / CL-015 | Approved exploration only | Preserve hand-drawn character; explore dot compositions avoiding religious cross reading. A/B/C artwork absent; no logo selected.
- CL-010 | Approved | Plate contain by default; explicit intentional crop variant preserving key content.
- CL-011 | Approved | Accessible mobile navigation.
- CL-013 | Approved | Link detailed guidelines rather than duplicate; reconcile legacy conflicts against approved decisions.
- CL-016 | Approved | brand/design-system/tokens.json is canonical in existing list format; CSS and DTCG exports derived, compatibility testing pending.
- CL-017 | Approved | GitHub authoritative; brand/shared-definition is the approved working ref until owner-approved merge; Claude artifact is downstream. 
CL-005 (live-site implementation), CL-012 (real imagery), CL-014 (missing components and creative directions) remain outside this approval. No final logo selection, PR merge, website modification or deployment authorized. Affected: BRAND.md, WORKFLOW.md, AGENTS.md, CLAUDE.md, design-system/SOURCE.md and future implementation files.

## Logo direction | 2026-12-08
- LOGO-001 | Approved direction | Owner selected A / Trail as strongest and most balanced after reviewing newly generated conceptual comparison. Preserve existing arcs and wordmark; retire Spark and Orbit. CL-009/015 exploration direction resolved; production artwork approval pending.
- LOGO-002 | Proposed execution | Trail v1: five increasingly sized dots along a gently rising trajectory, using scaled original irregular dot contour. Original arc subpaths and outlined wordmark unchanged. Six SVG candidates plus standalone review are in brand/explorations/logo/. Exact placement, count and size are designer proposals, not separately approved. Review 16/24/32/48/96px and minimum lockups. No production replacement until owner approves vector execution.

- LOGO-003 | Approved retention / exploration closed | Owner explicitly rejected Trail v1 and directed retention of the original version on 2026-12-08. Supersedes LOGO-001 selection, rejects LOGO-002 execution, and closes CL-009/015 exploration for now. Keep existing canonical mark and all lockups unchanged, including original dots and hand-drawn arcs. Trail files are historical rejected concepts only; do not promote, regenerate or implement them. No micro-mark or further logo redesign authorized.

## Creative philosophy | 2026-12-08
- ART-001 | Approved | Precision without perfection. “Beauty is not the absence of imperfection. It is the relationship between order and irregularity.” Owner endorsed the principle and Pi as a conceptual reference, not a literal motif. Celebrate organic geometry, human craft, material honesty, intentional imperfection and continuous evolution. Retain human judgment in AI-assisted work; welcome achievable hyperrealism and purposeful abstraction. Original logo remains unchanged. Specific visual treatments and public manifesto copy are not separately approved. Recorded by ChatGPT in BRAND.md v0.3.2.

## Art direction approval | 2026-12-08
Owner explicitly approved all seven proposed principles; no items deferred and no additional feedback. Extends ART-001.
- ART-002 | Approved | Organic geometry: order and irregularity.
- ART-003 | Approved | Material intelligence: tangible, authentic material qualities.
- ART-004 | Approved | Human process: evidence of making, experimentation and iteration.
- ART-005 | Approved | Arc, dot and line graphic vocabulary; separate from the unchanged original logo (LOGO-003).
- ART-006 | Approved | Controlled variation using digitized handmade source elements; procedural generator remains a future proposal, not an implementation approval.
- ART-007 | Approved | Grounded photography and achievable hyperrealism; authentic sources and truthful provenance; purposeful abstraction remains welcome.
- ART-008 | Approved | Physically inspired motion: formation, rhythm, trace, momentum and stillness.
Specific assets, pattern parameters, layouts, image licenses, animation specifications and application designs remain subject to review. No new logo work, website modification, merge or deployment authorized. Recorded in BRAND.md v0.3.3.

## Website experience | 2026-12-08
- WEB-001 | Approved direction | Minimal content, expressive execution. Living interactive hero with approved headline; autonomous motion and pointer/touch response; compact editorial controls and short contextual guidance; immediate path to work. Larger, louder image-led portfolio with progressive scroll reveals and dedicated case studies. Avoid generic text-left/image-right hero and marketing-heavy sections. Use original canonical logo; no visually stroked replacement wordmark.
- WEB-002 | Approved direction | Subtle colour changes on scroll. Initial prototype uses existing palette, with Cream and Forge Black as proposed expanded web surface usage; final palette sequence and exact transitions subject to review. Preserve contrast and reduced-motion preferences. Project art carries its own colours.
- WEB-003 | Prototype only | brand/explorations/website/living-canvas-v1.html. Actual SVG lockup references, procedural arc/dot/line canvas, compact controls, scroll-driven palette, staggered project studies and placeholder detail dialogs. No verified project media incorporated; production case-study routes, advanced controls, handmade source assets, browser/accessibility QA and exact typography/layout remain pending. No live site changes approved.

## Creative direction approvals | 2026-12-10
Source: ChatGPT creative direction handoff, transcribed in `brand/CREATIVE-DIRECTION.md`. Baseline `brand/shared-definition` @ 56799b5, BRAND.md v0.3.3. Recorded by Claude from the owner's two explicit approvals below. Approved is not implemented, and approval is not publication clearance. LOGO-003 is unchanged.
Owner's first approval (verbatim): "I approve the following Forge HQ proposals: WEB-004, ART-009, ART-010, ART-011, COPY-001, COPY-002, COPY-003, COPY-004, PORT-001, PORT-002, WEB-005, WEB-006, WEB-007, WEB-008, WEB-009, WEB-010. All unselected proposals remain pending. LOGO-003 remains unchanged. This approval does not authorize publication, deployment or PR merge."
Owner's second approval (verbatim): "I confirm project-level publication clearance for: Ambient.ai, Still Spring, Elation Health, Near Horizons, Expel, Gong, Apollo, Lyft, Guardant Health, Byron. All other projects remain private. Individual plates still require confidentiality, attribution and visual quality checks. No deployment authorized."
- WEB-004 | Approved specification | Website composition: living canvas, 12/8/4 grid, hero min 88svh, exact hero copy, Ink surface with one Ember accent.
- ART-009 | Approved specification | Studio poster (A2, six columns) and public manifesto direction. Public use of the copy is approved as direction only.
- ART-010 | Approved specification | Editable presentation cover, 1920 x 1080, 12 columns.
- ART-011 | Approved specification | Three-part social campaign: Define, Express, Evolve (1080 x 1350, 1080 x 1080, 1080 x 1920).
- COPY-001 | Approved | Homepage copy, CTAs and selected-work introduction.
- COPY-002 | Approved | Case-study copy framework and caption types. Verified content only; no placeholders or unverified results in publication.
- COPY-003 | Approved | About copy.
- COPY-004 | Approved | Contact copy and proposed form fields. Form implementation remains subject to CL-014; use a verified address only.
- PORT-001 | Approved | Homepage portfolio sequence, discipline tags, captions and tile widths. Omit any project that fails asset checks.
- PORT-002 | Approved | Portfolio quality and publication safeguards. Keep private review and public-ready sets separate.
- PORT-003 | Approved | Project-level publication clearance for Ambient.ai, Gong, Still Spring, Apollo, Elation Health, Lyft, Near Horizons, Guardant Health, Expel and Byron. All other projects remain private. Not blanket asset clearance: each asset must still pass (1) visual quality, typography, alignment and cropping; (2) confidentiality and sensitive information; (3) accurate authorship, creative contribution and attribution; (4) third-party imagery and asset usage rights; (5) clear distinction between exploration, mockup and finished work; (6) removal of unverified claims and unnecessary repetition. Particular attention: Expel internal presentation material, Near Horizons investment-related content, Elation Health healthcare-related information. PORT-001 sequence and PORT-002 safeguards maintained; LOGO-003 unchanged. No deployment, public asset upload, live-site modification or PR merge is authorized. Owner update, 2026-12-10.
- WEB-005 | Approved | Case-study structure and routes.
- WEB-006 | Approved specification | Scroll reveal: 88% scale, 24px offset, 65% opacity to settled; no reverse; native scrolling.
- WEB-007 | Approved specification | Tile hover, focus, touch and navigation: whole tile is one link, no image zoom, visible 2px focus ring.
- WEB-008 | Approved specification | Hero controls: Arc/Dot/Line, Variation, Remix, Pause/Resume, Work, hint.
- WEB-009 | Approved specification | Scroll palette: Ink, Ink Raised, Stone, Stone Light, Ink. Forge Black and Cream remain launch-only.
- WEB-010 | Approved specification | Responsive, reduced-motion and performance behaviour.
Owner update, 2026-12-10 (verbatim): "Record a new decision, PORT-003, as approved. Project-level publication clearance has been granted for Ambient.ai, Gong, Still Spring, Apollo, Elation Health, Lyft, Near Horizons, Guardant Health, Expel and Byron. All other projects remain private. Proceed with preparing these ten case studies and homepage compositions using the existing curated portfolio plates." Follow-up: "No deployment, public asset upload, live-site modification or PR merge is authorized."
Still open (not approved by this entry): CL-005 live-site implementation, CL-012 individual imagery and publication rights, CL-014 missing components, CL-016 derived token exports and compatibility tests, WEB-003 prototype validation and production readiness. Foundry generator commitment, navigation, service packages and pricing remain pending. No logo work, public upload, PR merge, deployment or live-site change is authorized.
Implementation status: private prototype only (`brand/explorations/website/portfolio-review/`, `brand/explorations/applications/`). See WORKLOG.md.
