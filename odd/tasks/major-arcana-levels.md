# Major Arcana — three levels
File: odd/tasks/major-arcana-levels.md

## Outcome and scope
Only The Fool has all three levels. Expand the other 21 cards and revise weak questions, including The Fool's, so learners can interpret a reading rather than memorize lists. Baseline: 24 lessons and 120 questions. Target: 22 × 3 ordered lessons × 5 questions = 330 questions (+210).

Authorized: lesson data, folder structure, sources, relevant tests and necessary integration under app/src/features/lessons and existing app flow tests. Keep saved lesson IDs, image credits, card order and unlocking behavior. No unrelated UI, persistence, remote operations or publication.

## Acceptance for each card
- Mirror fool/{card,basicLesson,intermediateLesson,advancedLesson,lessons,index}.ts and register lessons in level order. Keep the feature boundary intact.
- Basic: connect visible RWS cues to core meaning. Intermediate: apply the meaning to a specific question and spread position. Advanced: weigh plausible readings using context, contrasts and companion cards. No guaranteed predictions.
- Write original neutral Spanish. Each question has three distinct plausible options, one best-supported answer, an explanation of why it fits, and a relevant HTTPS source. Vary answer placement and scenarios. Check attribution and distinguish historical from contemporary interpretations.
- Research starting points: [recognition](https://tarostarot.com/practice/meaning-match), [single-card exercises](https://learntarot.com/exer11.htm), [card pairs](https://learntarot.com/exer15.htm), [major arcana](https://www.learntarot.com/journey.htm). Verify per-card material, not just indexes.

## Work units
All delegated direct: mapping required 4+ files; content work requires research, multiple modules and tests. Each card unit includes structure, content, registry and applicable checks. Rollback by card with its registration and tests, in reverse dependency order.

- [x] T01 Review The Fool and establish reusable three-level checks
- [x] T02 The Magician
- [x] T03 The High Priestess
- [x] T04 The Empress
- [x] T05 The Emperor
- [x] T06 The Hierophant
- [x] T07 The Lovers
- [x] T08 The Chariot
- [ ] T09 Strength
- [ ] T10 The Hermit
- [ ] T11 Wheel of Fortune
- [ ] T12 Justice
- [ ] T13 The Hanged Man
- [ ] T14 Death
- [ ] T15 Temperance
- [ ] T16 The Devil
- [ ] T17 The Tower
- [ ] T18 The Star
- [ ] T19 The Moon
- [ ] T20 The Sun
- [ ] T21 Judgement
- [ ] T22 The World
- [ ] T23 Enforce catalog-wide completeness, remove obsolete scaffolding and verify navigation and saved progress

## Checks and delivery
- Follow the existing MVP test-first approach (odd/tasks/arcania-mvp.md; explicit TDD approval there was plan-scoped). For behavioral changes observe RED → GREEN → REFACTOR. Run focused tests and, from app/, npm test -- --run, npm run lint and npm run build. Check lesson progression through the app flow tests. No test:e2e script identified.
- Branch codex/extend-info at be66ffb. Forecast: 2,500–4,000+ authored changed lines. Strategy: single-pr, size:exception explicitly approved by the user for the entire change. One PR holds T01 → T02–T22 → T23, with tests and docs alongside each change. No chain or remote operations. Use test-first development per the approved plan.
- Record commit IDs, counts and proof per unit. RDD disabled globally by explicit user request before T03: disabled/unmanaged for all remaining work. No review transactions. Keep ordinary verification.
- Checks per unit from app/: focused = npm test -- --run src/features/lessons/data/cards; full = npm test -- --run && npm run lint && npm run build; also git diff --check. Runtime harness: App.test.tsx during full suite.
- T01: RED missing contextual question and answer positions. GREEN focused 6/6, full 53/53, lint, build and diff check passed. Updated all 15 questions, explanatory links and app flow. 5662b59 (+229/-119, cumulative 348), medium under_budget; boundary be66ffb.
- T02: RED [1] instead of [1,2,3]. GREEN focused 9/9, full 56/56, lint, build and diff check passed. Saved magician-basic opens the intermediate lesson; rollback includes card metadata, levels, registration and app tests. 9b8ec20 (+339/-91; cumulative 778; net diff 774). Medium slice_budget_reached; user disabled review before consent. Next: T03.
- T03: RED completeness expected High Priestess levels [1,2,3], observed [1]. GREEN focused 11/11, full 58/58, lint, build and diff check passed. Added card-owned metadata and three original lessons; preserved image attribution, order and stable IDs. Bunning/Waite verified. Rollback: remove high-priestess modules and restore prior lesson/seed registration. 2e34f0e (+183/-95; 278 authored lines). Next: T04.
- T04: RED completeness expected Empress levels [1,2,3], observed [1]. GREEN focused 12/12, full 59/59, lint, build and diff check passed. Added three original levels and extracted Empress metadata from the shared seed list. Used Bunning's card-specific page and Waite's description. Rollback: remove Empress modules and restore prior lesson/seed registration. 318c36a (+144/-87; 231 authored lines). Next: T05.
- T05: RED completeness expected Emperor levels [1,2,3], observed [1]. A first GREEN run exposed incomplete answer-position coverage; reordered an advanced answer and reran. GREEN focused 13/13, full 60/60, lint, build and diff check passed. Added three levels, extracted card metadata and verified Bunning/Waite. Rollback: remove Emperor modules and restore prior seed/lesson. 3bea13e (+140/-87; 227 authored lines). Next: T06.
- T06: RED completeness expected Hierophant levels [1,2,3], observed [1]. First implementation check caught answer-position coverage missing two positions; diversified correct-choice placement and reran. GREEN focused 14/14, full 61/61, lint, build and diff check passed. Added original card metadata and three lessons grounded in Bunning/Waite. Rollback: remove Hierophant modules and restore its prior lesson/seed registration. b8941e5 (+140/-88; 228 authored lines). Next: T07.
- T07: RED completeness expected Lovers levels [1,2,3], observed [1]. First implementation check found correct-choice placement lacked the third position; diversified and reran. GREEN focused 15/15, full 62/62, lint, build and diff check passed. Added original levels grounded in Bunning/Waite. Rollback: remove Lovers modules and restore prior lesson/seed. b8c3cd4 (+140/-88; 228 authored lines). Next: T08.
- T08: RED completeness expected Chariot levels [1,2,3], observed [1]. GREEN focused 16/16, full 63/63, lint, build and diff check passed. Added card-specific visual meanings and three original reading lessons; verified Bunning and Waite references. Rollback: remove Chariot modules and restore prior lesson/seed. Commit/hash and count to be recorded by next task. Next: T09.
