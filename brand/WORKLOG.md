# Shared worklog
## 2026-12-08 | ChatGPT | shared definition
- Baseline: Claude design system single-file export dated 2026-12-08.
- Created readable brand definition, decision log, collaboration protocol and agent entry points on brand/shared-definition.
- No production implementation changes intended.
- Open: owner review of shared authority; Claude artifact reconciliation; logo selection; accessibility and mobile/Plate fixes; real portfolio content; token portability.
- Next: Claude reads this branch and checks its artifact against BRAND.md, reporting discrepancies without changing live files. Owner approves migration before merge.

## 2026-12-08 | ChatGPT | approved strategy v0.2
- Owner confirmed consolidated narrative, three creative disciplines and Workshop / Partnerships / Foundry naming; earlier discovery confirmed mixed clients, hybrid collective model, mixed revenue and AI as supporting differentiator.
- Updated BRAND.md and DECISIONS.md with STR-001 through STR-004. Claude should use these strategy decisions in subsequent work and reconcile the original founder-first narrative accordingly.
- Next creative milestone: visual identity refinement. Review existing mark and A trail / B spark / C orbit alternatives at small and large scales; select only after owner review. Then address contrast and raised surfaces, hero/Plate flexibility, and photography/motion direction.
- Blocker: alternative logo artwork has not been supplied in the export. Claude should provide a compact comparison preview from its existing artifact, not regenerate concepts unnecessarily.
- Claude is onboard per owner; reconciliation findings have not yet been written to this branch. GitHub authority migration and PR merge remain pending. No production changes or deployment.

## 2026-12-08 | Claude | design system snapshot and reconciliation against BRAND.md v0.2
- Base: `brand/shared-definition` @ 96f7adf (PR #27). No new branch; no merge, deploy or live-site change.
- Added (design-system 36 files incl. SOURCE.md and SHA256SUMS; explorations 3 files):
  - `brand/design-system/`: README.md, tokens.json, components (bundle.js, bundle.css, index.d.ts, 10 component guides, 11 previews), assets/Logo (6 SVGs, original raster, README), SOURCE.md (provenance, exclusions), SHA256SUMS. Byte-identical to artifact version 1796780201-37ea; artwork and wording untouched.
  - `brand/explorations/logo/`: README.md, comparison-sheet.html and .png (existing mark and lockups at 24 to 192 px, all documented grounds, raster vs trace, empty A/B/C slots). Images are referenced from design-system/assets/Logo, not copied.
  - `brand/DECISIONS.md`: Claude reconciliation, CL-001 to CL-017. Replaces the older draft PR #28.
- Checks: SVG and PNG hashes match the artifact's recorded sha256; SVGs contain no scripts or external references; contrast ratios computed; Plate crop, mobile nav and link-hover issues confirmed in bundle.css; comparison sheet rendered and viewed. Not done: Figma or Tokens Studio import, token DTCG export, live browser test of components.
- Excluded: artifact runtime and viewer code, private asset ids, generated tokens.css, proprietary fonts (none in the artifact; fonts load from Google Fonts), confidential or client files, NAS paths.
- Status:
  - Authority: artifact remains authoritative until the owner approves migration; repo is a snapshot (CL-017).
  - Finding: alternatives A trail / B spark / C orbit have no artwork anywhere; none generated (CL-015).
  - Finding: artifact copy and previews still carry the founder-first audience, "Six capabilities" and "small studio" wording that STR-001 to STR-004 supersede (CL-001 to CL-003).
- Outstanding owner decisions: CL-006 accent text on Stone (affects Stone-theme headlines and Ink-theme hero slab); CL-007 size rule; CL-008 stone-light and ink-raised; CL-009 mark refinement and cross-reading wording; CL-010 Plate default; CL-011 mobile nav; CL-015 mark choice and artwork source; CL-016 canonical token file; CL-017 migration of authority; wording updates CL-001 to CL-003.
- Implementation dependencies: regenerate tokens.css from tokens.json; React 18 and Google Fonts; approved copy before any artifact update; real Plate imagery with confirmed public rights; mark decision before a final vector; separate approval before any website or deployment work.
- Next: ChatGPT reviews the committed files from this branch. Owner approves or rejects CL entries. Claude then applies approved artifact changes and re-snapshots, working only from approved IDs.

## 2026-12-08 | ChatGPT | owner-approved reconciliation v0.3
- Base: brand/shared-definition @ c7a03b0; PR #27 remains draft.
- Owner approved CL-001–004, CL-006–011, CL-013, CL-015–017 as detailed in DECISIONS.md (logo exploration only, no final selection). GitHub now authoritative; Claude artifact downstream; canonical token file brand/design-system/tokens.json.
- Updated BRAND.md, DECISIONS.md, WORKFLOW.md, AGENTS.md, CLAUDE.md and design-system/SOURCE.md to reflect approvals. No component, token, logo or website implementation changes in this pass.
- Next creative task: inspect existing mark and comparison sheet; explore dot compositions retaining hand-drawn character without cross reading. A/B/C names have no artwork; do not present them as existing designs.
- Next implementation batch for Claude: reconcile approved copy, accessible accent semantics, raised surfaces, Plate contain/crop, accessible mobile menu, regenerate CSS and DTCG exports, standalone previews as needed; test and report against approved IDs. Update detailed guidelines to remove superseded rules; sync artifact from GitHub. 
- Still open: final logo choice; real case-study imagery; photography/motion; missing components; export compatibility and browser tests; PR merge and live-site implementation require separate approval.

## 2026-12-08 | ChatGPT | Trail v1 vector candidate
- Owner selected A / Trail; recorded LOGO-001. New execution LOGO-002 pending review.
- Generated six SVG candidates directly from GitHub originals, preserving both arc subpaths exactly and outlined wordmark geometry; replaced dot contours with five scaled original center-dot shapes. Added standalone review HTML. Local raster review rendered from the matching supplied export using equivalent transformation; 16px is below documented minimum and smallest dots are faint. Final vector not approved.
- Next: owner reviews Trail v1; after approval Claude promotes candidates to canonical assets and updates guides, previews, checksums and downstream artifact. No website or production asset changes; PR #27 remains draft.

## 2026-12-08 | ChatGPT | original logo retained
- Owner rejected Trail v1 and instructed retention of the original version. LOGO-003 supersedes LOGO-001 and LOGO-002. Logo exploration is closed; canonical logo assets and lockups remain unchanged. No candidate promotion, micro-mark or further redesign authorized.
- Updated BRAND.md v0.3.1, DECISIONS.md and logo exploration README. Historical Trail files retained for audit only.
- Next: develop graphic language and motifs using the original mark, followed by art direction and motion; Claude must exclude logo changes from the implementation batch. No merge, deployment or live-site change.

## 2026-12-08 | ChatGPT | creative philosophy approved
- Owner approved Precision without perfection and the relationship between order and irregularity, with Pi as a conceptual reference (ART-001). Updated BRAND.md v0.3.2 and DECISIONS.md.
- Next: develop graphic language, photography/illustration and motion proposals that express this philosophy without changing the original logo or using generic simulated craft. Distinguish authentic source materials from generated imagery. No implementation or deployment changes.

## 2026-12-08 | ChatGPT | art direction approved
- Owner approved ART-002–008 in full, with no deferrals or additional feedback. Updated BRAND.md v0.3.3 and decision log.
- Next: create representative application studies (website composition, studio poster, presentation cover and social campaign) using the original logo and approved graphic vocabulary. Source genuine handmade materials or clearly label procedural studies; do not claim generated or third-party work as handmade originals. Review before production. Foundry graphic generator remains exploratory.
- Documentation only; no assets, components, tokens, website, merge or deployment changed.

## 2026-12-08 | ChatGPT | website experience direction and prototype
- Owner endorsed refined hero composition, autonomous motion, responsive interaction, compact controls, guidance, portfolio scale and scroll reveals; requested subtle colour changes. Recorded WEB-001–003.
- Added brand/explorations/website/living-canvas-v1.html, isolated review prototype using canonical logo references and approved font families. Scroll palette includes proposed Cream/Forge Black usage outside launch contexts; contrast guard avoids low-contrast intermediate combinations. Portfolio images are explicitly procedural layout placeholders, not client work. Detail dialogs demonstrate click behavior only.
- Next: review in browser, refine controls and motion, replace placeholders with verified portfolio imagery and link real case-study routes; test responsive layouts, reduced motion, keyboard accessibility and performance. No production assets, website files, deployment settings or main branch modified.

## 2026-12-10 | Claude | portfolio review prototype (private, uncommitted)
- Objective: Portfolio Handoff. Retrieve, curate and place client artwork privately; build a private review prototype. Base: brand/shared-definition @ 56799b5, branch brand/portfolio-review (local only, not pushed).
- Added brand/explorations/website/portfolio-review/ (index.html, case.html, portfolio.css, portfolio.js, projects.json, .gitignore). Code and schema only; derivatives in assets/portfolio/ are gitignored and no client artwork is committed. Pages are noindex and carry a "not cleared for publication" banner. Original lockup referenced from design-system/assets/Logo; no logo change (LOGO-003).
- Curation (selected/candidate/excluded): Ambient 5/0/5, Gong 9/9/12, Still Spring 3/3/0, Elation 4/2/7, Lyft 4/5/7, Guardant 2/4/13, Apollo 19/13/28, Near Horizons 5/5/0, Expel 4/1/2, Byron 6/6/1. Placeholder copy accepted as example/exploration per owner.
- Figma portfolio file populated on all project pages plus Overview, Selected Work, Website Studies, Motion (private).
- Tests: Playwright desktop 1440 and mobile 390, keyboard focus order, reduced motion; no console errors or 404s, no horizontal scroll.
- Unresolved: Guardant thin; Apollo looping deck, Canva master folder, Expel full deck, gong-016 (node 22:50 not found), gong-017/018 not retrieved; rights/privacy flags (real speakers, clinical and product claims, Near Horizons deal terms, Apollo credential and QR slides, Byron notes sidebars) need owner clearance.
- Next: owner reviews prototype and clears publication per project. No push, PR, merge or deploy without approval.

## 2026-12-10 | Claude | imagery-first broadening for Near Horizons and Expel (uncommitted)
- Owner direction: prioritise imagery and layout range; exclude only sensitive-info slides (names and real people allowed).
- Near Horizons now 13 selected / 5 candidate / 3 excluded: adds photo+statement, case study with product screenshot, timeline diagram, research chart and matrix chart layouts. Deal terms, fund economics, investments and returns slides stay withheld.
- Expel now 11 selected / 7 candidate / 20 excluded: adds collage, report-cover showcase, web-page mockup grid, booth-photo mix and video-stills layouts. Roadmap, win-rate and upcoming-campaign slides stay withheld.
- Rights flags: customer logos on Expel slides, Near Horizons track-record figures and third-party logos, territory map shareability, team-portrait consent.
- Not yet reviewed: Expel deck slides 45 to 67. No push, PR, merge or deploy.

## 2026-12-10 | Claude | Elation display ads added to private review (uncommitted)
- Source: owner-supplied Display Ads Figma (Practice Checklist and Developer campaigns). Added five section boards at 1x native proportions (no upscaling): square and rectangle, leaderboard, skyscraper, Developer orange (selected) and Developer blue (candidate, colour-only variant). Elation now 8 selected / 3 candidate / 7 excluded.
- Flags: photos are credited by filename (Debra Snyder, Willa Kveta and others), so image licensing needs owner confirmation; Developer sizes are small on the board. Mobile sizes not exported yet.
- QA rerun clean (desktop and mobile). No push, PR, merge or deploy.

## 2026-12-10 | Claude | approved creative direction: records and private implementation (uncommitted)
- Base: origin/brand/shared-definition @ 56799b5 (rechecked, unchanged); local branch brand/portfolio-review (not pushed). Source: ChatGPT creative direction handoff, copied to brand/CREATIVE-DIRECTION.md.
- Recorded: DECISIONS.md "Creative direction approvals | 2026-12-10" (WEB-004 to WEB-010, ART-009 to ART-011, COPY-001 to COPY-004, PORT-001 to PORT-003, with the owner's two approvals verbatim); BRAND.md v0.3.4 summary section. Earlier entries untouched. LOGO-003 unchanged: no diff under brand/design-system, SHA256SUMS verified.
- Implemented privately (approved is not launched, not cleared):
  - portfolio-review: new hero with procedural arc/dot/line canvas and WEB-008 controls (pause persists per session), exact approved copy, positioning, disciplines, PORT-001 sequence via sequence.json (Apollo, Lyft, Near Horizons and Guardant moved to the approved positions), WEB-006 one-way reveal (desktop only), WEB-007 whole-tile links, WEB-009 palette stages, WEB-010 mobile and reduced motion, accessible menu, about and contact pages, COPY-002 case-study template (role, challenge, approach unverified and marked; Outcome omitted), hero text shadow removed.
  - applications/: website-composition, studio-poster (A2), presentation-cover (1920 x 1080), social-campaign (three pieces, three formats), shared procedural.js (seeded geometry, labelled procedural, not handmade), applications.css, fit.js. Live DOM and SVG, original lockups referenced unmodified.
  - assets/cleared-pass1/ (git-ignored, private): 51 of 84 plates with no open review flag; the other 33 held back for owner checks (rights, logos, claims, real people, notes sidebars). This is a pass-1 set, not clearance.
- Deviations: tile widths (full, 78%, 88%) are measured against the content width inside the page margins; poster supporting copy kept at the specified 16pt; optional animations use my own timing where unspecified (800ms cover as specified; six-second social sequence is 2.6s formation plus stagger); contact address and form not supplied (COPY-004); Ember on Ink only in hero canvas, cover and Express piece.
- Tests (Playwright, local server): 1440, 820, 390 and reduced motion; no console errors or 404s; no horizontal scroll; no broken images; tile order matches PORT-001; reveal works on desktop only and is one-way; pause persists across pages; 2px focus ring on tiles via keyboard; controls at least 44px; contrast Stone on Ink 11.0, Stone on Ink Raised 9.0, Ash on Ink Raised 5.8, Ink on Stone 11.0, Graphite on Stone 7.9, Ink on Stone Light 13.4. Not tested: real devices, screen readers, performance profiling.
- Open: CL-005, CL-012, CL-014, CL-016, WEB-003 validation; verified role, challenge, approach and outcome copy per project; contact address; per-plate clearance for the 33 held plates and attribution for the 51.
- Next: owner review. No push, PR, merge or deploy.

## 2026-12-10 | Claude | PORT-003 per-plate review and ten case studies (uncommitted)
- Records: handoff saved as brand/CREATIVE-DIRECTION.md (moved from brand/explorations/website/; referenced from BRAND.md, DECISIONS.md and this log). PORT-003 reworded in DECISIONS.md with the owner's update verbatim, the ten named projects, "all other projects remain private", the six per-asset checks and the extra care for Expel, Near Horizons and Elation Health. Base unchanged: origin/brand/shared-definition @ 56799b5. LOGO-003 unchanged.
- Per-plate review: all 84 existing plates viewed on per-project contact sheets, no new retrieval. Result: 40 pass, 29 hold (owner check outstanding), 15 omitted as repeats. Reasons are kept in the private review record only; committed case-data.json holds status, kind and caption.
  - Hold categories: statistics or performance claims; people portraits and named staff or speakers; internal-marking footers; third-party logos, brand names and stock-style photography; product screens; working-notes sidebars; QR codes; another agency's credit on a slide.
  - Expel: 3 of 11 pass (event identity and one narrative opener); the 7 slides with staff portraits, internal-marking footers, third-party photos or customer names are held. Near Horizons: 4 of 13 pass (cover, positioning, divider, statement); track-record figures, funding and exit statistics, portfolio logos, a third-party research chart, a portfolio-company case study and likely stock photography are held. Elation Health: 1 of 8 pass (an illustrated product announcement); healthcare, testimonial, statistic, partner-logo and photo-licence items are held.
  - Covers swapped where the first cover was held: Gong, Apollo, Lyft (disclosed). Every project keeps a passing cover, so none is omitted under PORT-001.
- Case pages now show only passing plates, each with a kind label (Finished, Exploration, Mockup) and a plain caption; repeats are not shown. Held plates appear only in a marked group when ?held=1 is added in private review. Role, challenge and approach stay marked unverified; Outcome omitted.
- Fix: case-study header and gallery inherited a graphite muted colour on the Ink body (near-invisible eyebrow, notes and captions). They now use explicit Ink surface tokens (Ash on Ink 7.12:1).
- Private pass set: assets/cleared/ (git-ignored) holds the 40 passing plates; replaces assets/cleared-pass1/. Still not clearance: attribution, rights and verified claims need the owner.
- Tests (Playwright, local server): home, about, contact, case and four application pages at 1440, 820, 390 and reduced motion: no console errors, 404s or horizontal scroll; all ten case pages at 1440 and 390 load with no errors and no broken images after a slow scroll; tile order matches PORT-001. Screenshots viewed for Expel, Near Horizons, Elation Health. Not tested: real devices, screen readers, performance.
- Owner questions: authorship and credit for each Apollo identity piece (one slide names another agency); consent for staff and speaker portraits; licence for stock-style photography (Elation, Near Horizons, Lyft, Still Spring); whether the Gong data graphics and Elation statistics are published findings; Expel internal-marked slides.
- No push, PR, merge, deploy, public upload or live-site change.

## 2026-12-11 | Claude | portfolio published at /work (owner approved)
- Owner approved on 2026-12-11: licences, consent, credit for the Apollo piece, Gong and Elation data as published findings, release of all held plates, and publication to the live site. The 29 held plates are now pass; the 15 repeats stay omitted.
- Published: no1owns/forgehq PR #29 merged to main (merge commit 8301e9e), Pages workflow completed successfully. Content is under work/ only: home, about, contact, ten case pages, 69 plates, the original Stone lockup copied unchanged (LOGO-003). The existing homepage and files are unchanged; no navigation link to /work/ was added. Brand docs, explorations and PR #27 (brand/shared-definition) were not published or merged.
- Public edits: private banner, "(private)" titles, unverified role, challenge, approach and deliverables placeholders and the held-plate group removed; Apollo credited "Creative by The Forge HQ"; contact page uses the address already on the live homepage; no form.
- Tests: Playwright on a local server, 13 pages at 1440 and 390: no console errors, 404s, broken images or horizontal scroll. Live URL not loaded from this session (the Pages host is blocked by the network policy), so check it in a browser.
