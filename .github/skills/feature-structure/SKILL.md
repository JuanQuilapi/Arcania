---
name: feature-structure
description: "Trigger: nueva feature, crear feature, estructura de carpetas, feature structure, dónde va este código. Define the feature-first structure for future features."
license: Apache-2.0
metadata:
  author: "JuanQuilapi"
  version: "1.0"
---

## Activation Contract

Load this skill when adding a feature or deciding where a new file belongs.

## Hard Rules

- Each feature lives in `app/src/features/<feature>/` and owns its data, domain, UI, styles, and tests.
- Export the feature only through `features/<feature>/index.ts`; never deep-import its internals from outside.
- `features/*/data/` holds plain data and types; no React.
- `features/*/domain/` holds pure logic and selectors; no React and no CSS.
- `features/*/components/` receives data and callbacks via props; it must not import feature data.
- Cross-feature UI or styles go in `app/src/shared/`; `shared/` never imports a feature.
- Co-locate tests with the code they cover. Keep `App.test.tsx` for the end-to-end flow only.

## Decision Gates

| File kind | Location |
|---|---|
| Types and content | `features/<feature>/data/` |
| Per-entity content | `features/<feature>/data/<entities>/<id>/` |
| Reducer, selectors, pure rules | `features/<feature>/domain/` |
| React state hook | `features/<feature>/use<Feature>.ts` |
| Presentational views | `features/<feature>/components/` |
| Feature styles | `features/<feature>/<feature>.css` |
| Header, footer, generic UI | `app/src/shared/components/` |
| Global tokens and reset | `app/src/index.css` |

## Execution Steps

1. Create the feature skeleton:

   ```text
   features/<feature>/
   ├── index.ts
   ├── <feature>.css
   ├── data/
   │   ├── types.ts
   │   └── <entities>/<id>/
   ├── domain/
   ├── components/
   └── use<Feature>.ts
   ```

2. Put types in `data/types.ts` and content in `data/<entities>/<id>/`; add a registry when more than one entity exists.
3. Implement rules in `domain/` and cover them with a co-located test.
4. Build props-only views; import the feature CSS from its screen component.
5. Export only the screen, hooks, and data that `App` needs from `index.ts`.
6. Run `cd app && npm test -- --run && npm run lint && npm run build`.

## Output Contract

Return the files created, the public exports added to `index.ts`, and the check results.

## References

- `app/src/features/lessons/` — reference implementation of data, domain, components, and tests.
