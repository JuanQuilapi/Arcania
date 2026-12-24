# Major Arcana — three levels
File: odd/tasks/major-arcana-levels.md

## Revised outcome — intelligent Major Arcana practice

At 7eb6899, 190 fixed questions, completion without accuracy and transient reveals do not demonstrate transferable learning. The user replaced the old 5-question content plan with 22 Major-only cards × (15 single + 30 temporal + 40 Celtic) = 1,870 exercises. Preserve valid work, folder structure, image rights, existing unlocks and IDs. T01–T08 are historical credits, not evidence of mastery coverage. The new work supersedes the remaining per-card backlog (T09–T23) in coordinated units.

Scope: app lesson data/domain, grimoire, menu and practice UI, local persistence, tests and related docs. Existing neutral Spanish for user-visible text and source labels. No server, remote operations, new publication or global review changes. Default to resilient versioned browser-local storage: remembers this device, not offline availability of the whole app.
- Draw five unique questions per stable attempt. Prefer unseen and targeted missed/due exercises, mix skills, vary option order. A practice round then two different qualifying sets of ≥4/5 earn one star and unlock the next level. Schedule 1/3/7/14/30 day reviews without removing mastery. Separate mixed practice cannot bypass certification.
- Single card: 15 different situations/skills. Temporal: 10 cases in each target position past/present/possible future, integrate the three. Celtic: 4 per target position in 10 unique cards, interpret the target with other positions. Ensure clear feedback/sources, plausible alternatives and distinct reasoning, not swapped labels. Use stable structured data, curated reusable scenarios and card-specific meanings. Avoid deterministic predictions.
- Sources: [Bunning card index](https://www.learntarot.com/journey.htm), [Celtic convention](https://www.learntarot.com/chcc.htm), [Waite II](https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot/Part_2). Use only the 22 Majors throughout.
- Routes: all revised tasks delegated direct due to research, multi-file code, UI and tests. Reverse each unit with its co-located tests, dependents first. No SDD.

## Work units
- [x] T01 Review The Fool and establish reusable three-level checks
- [x] T02 The Magician
- [x] T03 The High Priestess
- [x] T04 The Empress
- [x] T05 The Emperor
- [x] T06 The Hierophant
- [x] T07 The Lovers
- [x] T08 The Chariot

- [x] P01 Preserve discovered cards after navigation and reload, validate storage, migrate saved progress safely.
- [x] P02 Implement and test five-item sampling, mastery, item scheduling and review state.
- [ ] P03 Replace fixed content with structured, on-demand Major-only banks for all 22 cards, validate 66 lessons and 1,870 exercises.
- [ ] P04 Integrate stable attempts, spread views, persistent progress, stars, unlocks and retry/repaso in the mobile experience.
- [ ] P05 Add independent mixed practice across studied cards with targeted reinforcement.
- [ ] P06 Validate end-to-end learning, reload, mobile layout, payload, regressions and documentation.

## Checks and delivery
- Follow the existing MVP test-first approach (odd/tasks/arcania-mvp.md; explicit TDD approval there was plan-scoped). For behavioral changes observe RED → GREEN → REFACTOR. Run focused tests and, from app/, npm test -- --run, npm run lint and npm run build. Check lesson progression through the app flow tests. No test:e2e script identified.
- Branch codex/extend-info at be66ffb. Revised forecast: 5,000+ authored changed lines. Strategy: single-pr, size:exception explicitly approved by the user for the entire change. One PR holds T01–T08 → P01–P06, with tests and docs alongside each change. No chain or remote operations. Use test-first development per the approved plan.
- Record commit IDs, counts and proof per unit. RDD disabled globally by explicit user request before T03: disabled/unmanaged for all remaining work. No review transactions. Keep ordinary verification.
- Checks per unit from app/: focused = npm test -- --run src/features/lessons/data/cards; full = npm test -- --run && npm run lint && npm run build; also git diff --check. Runtime harness: App.test.tsx during full suite.
- T01: RED missing contextual question and answer positions. GREEN focused 6/6, full 53/53, lint, build and diff check passed. Updated all 15 questions, explanatory links and app flow. 5662b59 (+229/-119, cumulative 348), medium under_budget; boundary be66ffb.
- T02: RED [1] instead of [1,2,3]. GREEN focused 9/9, full 56/56, lint, build and diff check passed. Saved magician-basic opens the intermediate lesson; rollback includes card metadata, levels, registration and app tests. 9b8ec20 (+339/-91; cumulative 778; net diff 774). Medium slice_budget_reached; user disabled review before consent. Next: T03.
- T03: RED completeness expected High Priestess levels [1,2,3], observed [1]. GREEN focused 11/11, full 58/58, lint, build and diff check passed. Added card-owned metadata and three original lessons; preserved image attribution, order and stable IDs. Bunning/Waite verified. Rollback: remove high-priestess modules and restore prior lesson/seed registration. 2e34f0e (+183/-95; 278 authored lines). Next: T04.
- T04: RED completeness expected Empress levels [1,2,3], observed [1]. GREEN focused 12/12, full 59/59, lint, build and diff check passed. Added three original levels and extracted Empress metadata from the shared seed list. Used Bunning's card-specific page and Waite's description. Rollback: remove Empress modules and restore prior lesson/seed registration. 318c36a (+144/-87; 231 authored lines). Next: T05.
- T05: RED completeness expected Emperor levels [1,2,3], observed [1]. A first GREEN run exposed incomplete answer-position coverage; reordered an advanced answer and reran. GREEN focused 13/13, full 60/60, lint, build and diff check passed. Added three levels, extracted card metadata and verified Bunning/Waite. Rollback: remove Emperor modules and restore prior seed/lesson. 3bea13e (+140/-87; 227 authored lines). Next: T06.
- T06: RED completeness expected Hierophant levels [1,2,3], observed [1]. First implementation check caught answer-position coverage missing two positions; diversified correct-choice placement and reran. GREEN focused 14/14, full 61/61, lint, build and diff check passed. Added original card metadata and three lessons grounded in Bunning/Waite. Rollback: remove Hierophant modules and restore its prior lesson/seed registration. b8941e5 (+140/-88; 228 authored lines). Next: T07.
- T07: RED completeness expected Lovers levels [1,2,3], observed [1]. First implementation check found correct-choice placement lacked the third position; diversified and reran. GREEN focused 15/15, full 62/62, lint, build and diff check passed. Added original levels grounded in Bunning/Waite. Rollback: remove Lovers modules and restore prior lesson/seed. b8c3cd4 (+140/-88; 228 authored lines). Next: T08.
- T08: RED completeness expected Chariot levels [1,2,3], observed [1]. GREEN focused 16/16, full 63/63, lint, build and diff check passed. Added card-specific visual meanings and three original reading lessons; verified Bunning and Waite references. Rollback: remove Chariot modules and restore prior lesson/seed. 7eb6899 (+140/-86; cumulative 2,196). Revised scope approved; next P01.
- P01: RED `src/App.test.tsx` discovery persistence checks failed 3/3 before implementation. GREEN focused features 52/52, App flow 14/14, full 71/71; lint, build and diff check passed. Added `arcania.discovered-cards.v1`; restores only known cards, unions completed supported lesson IDs, and handles inaccessible storage without dropping session state. Runtime harness: App.test.tsx 14/14. Rollback: revert discovery hook/domain, grimoire integration and P01 tests; existing `arcania.lesson-progress.v1` remains untouched. 6f97bea (+232/-35; 267 authored lines). Next: P02.
- P02: RED new smart-practice domain test failed on its missing module before implementation. GREEN focused `src/features` 57/57, App flow 14/14, full 76/76; lint, build and diff check passed. Added local v1 smart-practice state, unique 5-item sampling with unseen/due prioritization, practice-before-qualification, two disjoint ≥4/5 rounds, persistent mastery, duplicate-attempt protection, and 1/3/7/14/30-day review scheduling. Mixed rounds cannot qualify. Runtime harness: App.test.tsx 14/14; existing screens remain unchanged until P04. Rollback: remove `smartPractice.ts` and its tests/exports. Commit/hash and authored count to be recorded later. Next: P03.
