# Arcania MVP — ODD Feature Plan

## Objective

Build a free, personal, Duolingo-inspired tarot learning PWA: a carefully sourced Rider–Waite–Smith (RWS) Major Arcana curriculum, short reviewed lessons, local progress, offline use, and user-controlled data export/import. No implementation or validation has been performed yet; this document is the recovery plan for the authorized feature.

## Problem and why

A beginner needs a structured, approachable way to learn tarot meanings without requiring an account, paid service, or network connection. The app should make the source and licensing of learning material transparent and keep study history under the learner's control.

## Scope and constraints

- **Stack:** React, TypeScript, Vite, project-owned CSS, `vite-plugin-pwa`, and IndexedDB for local progress.
- **Curriculum:** 22 RWS Major Arcana, with approximately 110 reviewed questions. Verify provenance and the individual license for every card/image before inclusion. Do not use AI-generated reference cards.
- **Privacy:** no server, accounts, monetization, social features, or AI services. Progress stays local; export/import is user-initiated.
- **Publishing:** target GitHub Pages. Proposed URL `https://juanquilapi.github.io/Arcania/` is **unverified and not deployed**; do not imply a live site until confirmed.
- **Language:** All learner-facing app text, quiz content, accessibility labels, page metadata and feedback must be in neutral Spanish (explicit user requirement). Set the document language to Spanish. Internal code identifiers and technical documentation remain English.
- **Delivery:** progressive Conventional Commits, one coherent behavior or setup unit at a time; tests and relevant docs travel with the behavior. No PR creation is authorized by this plan.
- **TDD:** enabled by the user's explicit approval for this plan. For behavior tasks, observe a failing test before implementation, make it pass, then refactor while keeping checks green. A setup task that establishes a previously absent test harness has no pre-existing harness for a meaningful RED step; record that honestly and begin RED/GREEN/REFACTOR for the first behavior test. Visual inspection complements, but never replaces, behavioral tests.
- **TDD source:** explicit user approval in the current session. Planned test commands (not yet configured or run): `npm test -- --run` (Vitest via the `test` script), `npm run build`, and `npm run test:e2e` (Playwright).
- **Planning forecast:** approximately 1,500–2,500 authored changed lines across the feature, excluding generated lockfiles and images. The ~400 authored-line heuristic is advisory per task, not a cap: do not omit tests, documentation, comments, or whitespace or minify to meet it. Track actual additions plus deletions from work-unit commits. Delivery strategy is `ask-on-risk`; the user selected feature-branch-chain (option 1). Local integration branch: codex/arcania-mvp. Keep implementation slices reviewable. No push, PR, or merge authorized.
- **Repository state:** empty repository on unborn `main`; `.DS_Store` and `.atl/` are existing user data and must remain untouched. Implementation authorized; created the local unborn integration branch codex/arcania-mvp; commit IDs: none.
- **Remote boundary:** remote URL is `https://github.com/JuanQuilapi/Arcania.git`. Local commits are authorized for implementation; remote access/publication still requires explicit confirmation of destination, operation, and credential/session.
- **Review:** local read-only status indicated receipt-driven development defaults on. Candidate consent remains separate. Do not run review lifecycle commands from this planning task; implementation follows native policy if/when applicable.
- **Persistence:** Engram mirror `odd/arcania-mvp/tasks` is pending because Engram returned `unknown_project`. Do not repair configuration, retry, or claim the mirror exists; local plan remains authoritative for now.

## Work units

All tasks are **unchecked**. Each implementation task is delegated because the work spans multiple non-trivial files and/or needs repository exploration before writing. Keep tests and docs alongside the behavior they verify. Each task closes with an observed focused check, Conventional Commit, commit ID, runtime evidence (or explicit `N/A` reason), and rollback boundary recorded here. No checks or commit results are claimed yet.

### T01 — Establish the app shell and test harness

- [x] Create the React + TypeScript + Vite application shell, project scripts, Vitest configuration, and a minimal app smoke test; keep project-owned CSS as the styling basis.
- **Acceptance:** app starts and builds; `npm test -- --run` runs the smoke test; no product behavior is implied by scaffolding.
- **Checks:** `npm test -- --run`; `npm run build`. Harness bootstrap has no pre-existing test runner, so RED is N/A for harness creation; capture RED before implementing the first behavior in T02/T03.
- **Commit intent:** `feat(setup): establish the React app and test harness`.
- **Route / trigger:** delegated direct; multiple non-trivial configuration and app files, requiring exploration before writing.
- **Runtime / rollback:** record actual start/build scenario; remove only app scaffold and its project configuration if reverted, preserving `.DS_Store` and `.atl/`.

### T02 — Add sourced Major Arcana content and curriculum

- [ ] Add the 22-card curriculum, approximately 110 reviewed questions, and only assets whose provenance and individual licenses have been verified and recorded.
- **Acceptance:** content schema validates; questions have reviewed answers/explanations; each included asset has source and license evidence. Exclude any asset whose rights are unclear; no AI-generated reference cards.
- **Checks:** test schema/content validation with `npm test -- --run`; `npm run build`.
- **Commit intent:** `feat(curriculum): add verified Major Arcana learning content`.
- **Route / trigger:** delegated direct; researching and reviewing many entries/assets before writing is preparation for a multi-file content change.
- **Runtime / rollback:** exercise a representative content load; rollback the content and its verified asset set together, without affecting app shell.

### T03 — Implement lesson, answer, and progress domain behavior

- [ ] Implement question selection/answer evaluation, lesson progression and review behavior, plus local progress persistence through IndexedDB.
- **Acceptance:** correct/incorrect answers and progression are deterministic and tested; progress survives reload locally; failures to persist are surfaced safely without losing unrelated data.
- **Checks:** TDD RED → GREEN → REFACTOR; `npm test -- --run`; `npm run build`.
- **Commit intent:** `feat(learning): implement lessons and local progress`.
- **Route / trigger:** delegated direct; domain logic and persistence cross multiple non-trivial files, with data-loss implications.
- **Runtime / rollback:** exercise a lesson and reload persisted progress; rollback domain/persistence behavior and its tests together, preserving unrelated app shell/content.

### T04 — Build accessible study views and data backup

- [ ] Add responsive study views for the curriculum, lessons, answers, explanations, and progress, with accessible keyboard/focus behavior; implement explicit progress export/import.
- **Acceptance:** core study flow works on narrow and wide screens; keyboard users can complete it; backup is user-initiated, validated on import, and does not silently overwrite incompatible data.
- **Checks:** TDD RED → GREEN → REFACTOR for behavior; `npm test -- --run`; `npm run test:e2e`; `npm run build`; manual keyboard and responsive smoke checks.
- **Commit intent:** `feat(ui): add accessible study flow and progress backup`.
- **Route / trigger:** delegated direct; UI, accessibility, backup validation, and integration span multiple files and require visual/runtime checks.
- **Runtime / rollback:** exercise a study and export/import scenario; rollback views and backup flow together while retaining independent domain behavior.

### T05 — Add offline PWA behavior and safe update handling

- [ ] Configure the PWA manifest, service worker, and offline asset/data behavior; communicate when a new app version is available without silently discarding study state.
- **Acceptance:** installability metadata is valid; app shell and curated lesson content work offline after first load; updates do not erase IndexedDB progress.
- **Checks:** TDD RED → GREEN → REFACTOR where behavior is testable; `npm test -- --run`; `npm run build`; `npm run test:e2e`; verify offline and update scenarios in a browser.
- **Commit intent:** `feat(pwa): enable offline study with safe updates`.
- **Route / trigger:** delegated direct; service-worker lifecycle and app update behavior span multiple files and need runtime verification.
- **Runtime / rollback:** test first-load/offline/update behavior; rollback worker/manifest integration without deleting user progress.

### T06 — Document use, verify Pages configuration, and complete QA

- [ ] Write an explanatory README covering learning flow, privacy/local storage, backup, sources/licenses, and setup; configure the GitHub Pages build/deployment workflow and verify the base-path configuration.
- **Acceptance:** README explains how to run and use the app and clearly distinguishes a configured URL from a deployed, verified site; build supports the Pages base path; full checks pass. Publishing remains a separately authorized remote action.
- **Checks:** `npm test -- --run`; `npm run test:e2e`; `npm run build`; inspect generated output/base path and workflow configuration. Do not claim remote deployment from local checks.
- **Commit intent:** `docs(release): document the app and configure Pages delivery`.
- **Route / trigger:** delegated direct; documentation and deployment configuration require reading the completed app behavior and coordinating multiple non-trivial files.
- **Runtime / rollback:** verify local Pages-mode build; rollback only README/workflow/base-path configuration, leaving the working app intact.

## Progress and evidence

- T01 complete: `0e4b3ed` on the integration branch. Vitest: 1 pass; build and lint passed; local server returned the app; user confirmed the welcome screen. Medium-risk reliability review acknowledged, no findings.
- T02 pilot slice on `codex/fool-pilot`: source the RWS Fool image from Commons, verify its rights, write original wiki-grounded questions (one correct answer and two plausible distractors), and expose a small playable sample. Preserve the broader curriculum target. Route: one delegated writer; content, asset records, UI and tests span multiple files.
- Pilot implemented: one Commons illustration (Pamela Colman Smith, 1910), five sourced Spanish questions with 15 choices. Three tests passed; lint, production build and /Arcania/ build passed. Chrome rendered the Spanish welcome screen locally. Remaining T02: 21 cards and their questions.
- No remote operations authorized for delivery. No local progress, backup, offline support, or completed 22-card course yet.

## Next step

Verify the pilot in the running app before expanding the deck. Keep the local task file authoritative while the Engram mirror is pending.
