# Bidirectional collaboration
Both ChatGPT and Claude may read and propose edits to the shared brand files. Ayo is final creative authority. This workflow is proposed for adoption with the shared definition.

## Start every session
1. Read BRAND.md and brand/DECISIONS.md from the latest approved branch; check brand/WORKLOG.md and relevant open PRs. During initial adoption use brand/shared-definition.
2. Record the branch and commit or blob SHA used. Read only affected implementation files; do not reload the entire system unnecessarily.
3. Distinguish settled rules, proposals, unresolved decisions and implementation issues. If Claude's artifact differs, document the conflict and ask the owner to resolve it; never overwrite either silently.

## Write back
Either agent may draft a change, create a topic branch and open a PR. Re-read the target file before editing; use current blob SHA or base commit. Do not force push, overwrite concurrent edits or merge without owner approval. Prefer a small diff. Update BRAND.md for approved brand changes, DECISIONS.md for status/rationale and WORKLOG.md for handoff. Record implementation and tests separately from design approval. If a change affects tokens, regenerate derived CSS/exports using the existing generator if available; do not hand-maintain conflicting canonical copies.
For a handoff include: objective, base ref/SHA, changed files, decisions and approval status, tests/preview, unresolved items, next action. The next agent reads this, verifies current refs, and continues; it does not need the full chat transcript.

## Ownership and efficiency
ChatGPT: strategy, direction, curation, independent QA, scoped documentation edits.
Claude: repository implementation, asset integration, code, tests, previews, and write-back of implementation findings.
Both: propose changes and reconcile documented decisions. Local scripts: deterministic file processing and exports. NAS: selective archival retrieval only; no routine dependency. No automatic cross-platform sync is implied: each agent reads/writes GitHub during an authorized session.

## Public repository safety
No confidential client originals, personal information, credentials, private NAS paths or unpublished client material. Private inventories belong in a separate access-controlled location. Verify publication rights before committing assets. Do not change DNS, production configuration, live pages or deploy without separate approval. Keep docs-only adoption on a topic branch pending review.
