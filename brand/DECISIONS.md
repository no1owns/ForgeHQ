# Brand decision log
Baseline imported from Claude export, 2026-12-08. Status terms: settled (recorded as such in source), proposed (not approved), open, implementation issue. Owner approval is required for new brand decisions.

## Settled in source
- Full name; founders first; established tech teams second.
- Ink/Stone lead, exact Ember accent; Amber accent text on Ink.
- Exact Ember on Stone was selected over a darker option; accessibility remains unresolved.
- Cormorant Garamond wordmark; stacked/horizontal lockups.
- Instrument Serif, Hanken Grotesk, DM Mono; editorial scale.
- Mark-led hero; true-colour public client work in Plates.
- Sentence case, italic accent phrase, mono labels, square layouts, hairlines, no shadows, one ember moment, display descender protection.

## Proposed in source
- stone-light #E6E7E5; ink-raised #243038.

## Open from source
- Final mark: A trail / B spark / C orbit; B recommended by Claude, owner choice pending.
- Real case-study Plates; photography/video direction; forms/footer/slides; placeholder facts; Figma library.

## ChatGPT audit proposals (not approved)
- Accessible accent treatment; preserve exact Ember for decorative use.
- Mobile navigation; Plate contain default with intentional crop option; portable previews; consistent logo paths.
- DTCG-compatible token export; flexible hero/plate variants; optional italic accent; broader positioning narrative.
- Shared GitHub authority and workflow; lightweight asset catalogue; NAS archival approach; cross-channel extensions.

## Change entry format
Date | ID | status | decision | rationale | owner approval reference | affected files | author/agent.
Never promote proposed to settled without explicit owner approval. Keep previous decisions traceable through Git history.

## Claude reconciliation, 2026-12-08 (not approved)
Base: `brand/shared-definition` @ 33546f6 compared with the Claude design system artifact (version 1796780201-37ea, tokens/components/CSS read; viewer code skipped). Nothing here changes BRAND.md, the artifact or the live site. Every entry is proposed or open until the owner approves; the artifact stays authoritative until migration is approved.
Entry format: ID | status | finding | proposal | affected | owner approval.

### A. Conflicts and implementation issues
- CL-001 | implementation issue | Exact Ember #EF6C22 on Stone #D2D3CF is 2.04:1 (on stone-light #E6E7E5, 2.48:1). Fails 3:1 even for large text. On Ink it is 5.4:1 (passes AA); Amber #E8AA4E on Ink is 8.13:1. The artifact's `--accent-text` on Stone and the hover colour of `.fh-link` and `.fh-headline em` use exact Ember. | Owner decision, keeping the settled "exact Ember" choice intact. Options: (1) Ember only for non-text marks, fills, rules and large display on Ink, with Graphite/Ink for text on Stone; (2) allow a darker text-only tone on light (previously rejected by owner, so only if reopened); (3) accept as a known exception with the italic accent phrase set on Ink only. Recommend 1: nothing settled is reversed. | tokens.json, bundle.css | pending
- CL-002 | implementation issue | Plate frame uses `object-fit: cover`, which crops true-colour client work, against the settled "true-colour public client work in Plates". ChatGPT proposal: contain by default. | Default `contain` on a Stone/Ink mat; `cover` as an explicit per-Plate option. Colour fidelity is unchanged. | Plate component, bundle.css | pending
- CL-003 | implementation issue | Mobile (≤720px) hides the nav entirely with no replacement, so there is no navigation on phones. | Add a menu control (small mono "Menu" toggle, square, hairline). | SiteHeader, bundle.css | pending
- CL-004 | conflict | Live site uses "ForgeHQ", near-black #0a0a0a, Amber #F59E0B / orange #EA580C, and Afacad Flux. The settled name is "The Forge HQ" and the system is Ink/Stone/exact Ember with Instrument Serif, Hanken Grotesk, DM Mono. The live site implements neither the artifact nor BRAND.md. | Migration is a separate owner-approved implementation task. Naming fix is the cheapest first step. Not started. | live site (read only) | pending
- CL-005 | conflict | Earlier Claude site brief and copy (outputs for the website workflow, not in this repo) used the "ForgeHQ" name, a different palette and fonts, a CMO-at-Series A-C audience, and a "warm professional" tone. BRAND.md settles founders first, established tech second. | Treat those drafts as superseded for brand, audience, name and type. Keep reusable facts (client roster, work types, scopes). Rewrite copy against BRAND.md before any build. | none in repo | pending

### B. Missing from BRAND.md (present in the artifact)
- CL-006 | proposed | BRAND.md has no tokens beyond the hex table. The artifact holds light=Stone and dark=Ink themes, the editorial scale 13/16/21/28/38/64/96, semantic names (`--accent`, `--accent-text`, `--accent-text-inverse`, `--on-accent`, `--surface`) and component rules. | Do not copy these into BRAND.md. Pick one canonical home (CL-007) and link to it.
- CL-007 | open | Two token sources would drift (artifact `tokens.json` custom format vs. a repo file). The repo's `projects/brand-system-studio` already exports DTCG-shaped JSON (Figma and Tokens Studio compatibility untested). | Owner picks the single canonical token file. Recommend a `brand/tokens.json` in DTCG format exported from the artifact, with BRAND.md linking to it. The artifact then consumes or mirrors it.
- CL-008 | proposed | Component inventory in the artifact: Button, Link, Eyebrow, Headline, Panel, SiteHeader, Plate, Hero. Missing: forms, footer, slides, case-study page. | Keep as open work; no change to BRAND.md.
- CL-009 | open | Settled owner decisions not recorded in BRAND.md or this log: refine the dot-cluster mark so it does not read as a religious cross; hand-drawn mark feel retained. | Record under mark selection. Constraint applies to options A/B/C (CL-010).

### C. Open in both sources
- CL-010 | open | Mark: A trail / B spark (Claude recommendation) / C orbit. Not selected. Candidate must pass the no-cross-reading constraint at small sizes (CL-009).
- CL-011 | open | Real case-study Plates, photography/video direction, placeholder facts, Figma library. Real client assets come from private storage; none enter this public repo without approval.

### D. Artifact-internal inconsistencies
- CL-012 | implementation issue | Artifact notes record the darker Ember being removed (2026-11-03) but the accent-text rules and README wording still treat accent text as safe on Stone. | Align wording with whichever CL-001 option is approved.
- CL-013 | implementation issue | Hero uses `--accent-text-inverse` for the italic phrase; Headline uses `--accent-text`. Behaviour differs by context without documentation. | Document the pair once in the canonical token source.

### E. ChatGPT proposals, Claude assessment (recommendations only)
- Accessible accent plus decorative exact Ember: agree, see CL-001.
- Plate contain default; mobile nav; portable previews; consistent logo paths: agree, see CL-002, CL-003. Previews and logo paths are low risk.
- DTCG export: agree, see CL-007.
- Flexible hero/plate variants; optional italic accent: agree only as options. The italic accent phrase is settled and stays the default.
- Broader positioning narrative; cross-channel extensions: defer. Founders first / established tech second stays settled.
- Asset catalogue and NAS archival: agree to a metadata-only catalogue. No NAS paths, private files or client assets in this public repo.

### F. Provenance and process
- CL-014 | proposed | Source of truth: BRAND.md + this log + WORKLOG for brand sessions. Sessions read those three, plus the artifact only for a component or token question, and record the base branch and SHA. No other brand context is reloaded. Artifact stays authoritative until the owner approves migration.
