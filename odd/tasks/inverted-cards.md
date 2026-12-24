# Reversed Major Arcana and independent practice
File: odd/tasks/inverted-cards.md

## Outcome
The user created codex/inverted-cards at fb74303 (tree equal to main ebc8066). All 22 cards currently have a single orientation. The existing practice unlocks evaluation after one session but requires two passing evaluations for mastery and restricts access to later levels. Add meaningful reversals and let learners choose how to practice.

## Authorization and constraints
- Local app source, tests and relevant docs only. Keep all 22 Majors, stable upright identities, smart review, discoveries and earned stars. Keep the Celtic Cross upright. No remote operation or PR creation. Neutral Spanish UI. RDD explicitly off: disabled/unmanaged.
- Orientation is a reading lens, not a mechanical opposite. Keep visual facts stable; vary interpretations for blocked, internal or excessive expression as appropriate. References: [Joan Bunning](https://www.learntarot.com/howcard.htm), [Labyrinthos](https://labyrinthos.co/blogs/learn-tarot-with-labyrinthos-academy/how-to-interpret-reversed-tarot-cards).
- Preserve the ≥80% threshold as 6/7. One complete practice in that level opens evaluation. One passing evaluation earns only its own star. Selecting a level, practicing and mixed review grant no stars. Keep prior progress and prevent earlier five-item sampling history from blocking seven-item sessions.

## Work units and acceptance
All units delegated direct: multi-file mapping, authored content, state/UI changes and functional checks. Rollback each unit with its tests in reverse dependency order.
- [x] R01 Add a reversible card view for all 22 cards. Rotate artwork only, indicate orientation, update Discover meanings and keywords. Preserve orientation across tabs. Keep symbol names and physical descriptions; adapt interpretive text, marker coordinates, touch targets and accessible labels in Observe.
- [x] R02 Add distinct upright and reversed cases to single and temporal lessons. Match visible orientation, consultation, explanation and distractors. Surface both orientations in ordinary rounds, avoid duplicate scenarios and keep history separate. Verify 1/3/10 spread integrity and unchanged Celtic material.
  - c42b1c4 (+644/-17, cumulative 1,321). RED 2 failures; GREEN focused 98/98, full 115/115, lint, build and diff passed. Chrome 390px basic and temporal rounds: labels, rotation, answers and next worked. Added 5 reversed single and 15 reversed temporal exercises per card. Target orientation varies; companion cards and Celtic spreads stay upright. Next R03.
- [x] R03 Enable independent level selection, including direct navigation and a non-contiguous star display. Always offer separate practice and evaluation controls. Seven questions per round including mixed practice. Make the gate explicit and retain prior earned stars and eligibility on reload.
  - c17a650 (+426/-427; cumulative 2,174). RED 4 failures; GREEN 99/99 focused, 116/116 full, lint/build/diff passed. Independent star controls, practice and evaluation actions and seven-question rounds. Chrome 320/390: advanced practice, failed 5/7, passed 6/7, only the third star earned. Grimoire fits nine cards per page for larger level controls. Next R04.
- [x] R04 Verify all screens on narrow mobile, marker alignment, orientation and answer consistency, old storage, repeat attempts, scoring, review, free practice and revised Spanish documentation.
  - 7dfeeae (+233/-75; cumulative 2,482). Independent Chrome 320/390px verification reproduced predictable orientation ordering and tiny adjacent star controls. RED two ordering failures and a UI regression check, GREEN 104/104 focused, 121/121 full, lint, build, diff check passed. Final mobile smoke: both orientations in varied order, mixed navigation, mirrored symbol targets, saved practice on reload, 44px level picker and no horizontal overflow. Spanish README updated. No physical device check.

- [x] R05 Restore the original 12-card grimoire layout and passive stars below revealed cards. Preserve non-contiguous earned states and the new selector inside card detail only. Delegated direct (coordinated components, styles, tests and docs), same local single-PR scope. Check exact star positions, paging and narrow layouts.
  - fc7319c (+54/-200). RED 4 failures. GREEN focused `cd app && npm test -- --run src/features/grimoire src/App.test.tsx` 31/31, full 120/120, lint/build/diff passed. Chrome 320/390px: 12+10 cards, hidden backs, ☆☆★ and ★☆★, no overflow; level selection remains inside each card. Supersedes the R03/R04 grid picker only. Rollback: revert R05 grid and test changes together.

## Checks and delivery
- Continue the approved test-first curriculum approach from odd/tasks/major-arcana-levels.md: RED → GREEN → REFACTOR. Focused from app/: npm test -- --run src/features/lessons src/App.test.tsx. Full: npm test -- --run && npm run lint && npm run build. Run git diff --check. Use isolated local Chrome smoke tests. No npm test:e2e script.
- Forecast 1,400–2,600 authored additions + deletions. Strategy single-pr: the user explicitly approved size:exception for R01–R04 together on codex/inverted-cards. Local work-unit commits only.
- R01 implementation verified locally. RED: 2 new tests failed. GREEN: focused 92/92, full 109/109, lint, build and git diff --check passed. All 22 cards have reversed summaries, keywords and per-symbol interpretations. Only The Fool had positioned hotspots; others retain their lists. No layout smoke yet.
- R01 58f8d08 (+616/-44; cumulative 660 including tracker). Single PR scope: R01–R04 and R05 grid revision. No push or PR creation.
