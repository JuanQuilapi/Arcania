---
name: pr-standard
description: "Trigger: PR, pull request, abrir PR, crear PR, descripción de PR. Create a PR with a Spanish title and a body limited to Qué cambia and Por qué."
license: Apache-2.0
metadata:
  author: "JuanQuilapi"
  version: "1.0"
---

## Activation Contract

Load this skill when the user asks to create, open, or write a pull request, or to write its title or description.

## Hard Rules

- Write the PR title in Spanish.
- Write the PR body in Spanish.
- The body MUST contain only these two sections, in this order:
  1. `## Qué cambia`
  2. `## Por qué`
- Do NOT add any other heading, checklist, test steps, screenshots, review notes, or closing text.
- Use the `gh` CLI. Do not invent a base branch or include unrelated changes.
- Never add sections such as "Cómo probar", "Notas", "Checklist" or "Screenshots".

## Decision Gates

| Situation | Action |
|---|---|
| The user names a base branch | Use that branch |
| No base branch is given | Use `main` |
| There are uncommitted changes | Commit them first |
| A PR already exists for the head branch | Update its title and body instead of creating another |

## Execution Steps

1. Run `git status -sb` and `git log --oneline <base>..HEAD`; confirm the branch is pushed.
2. Read `git diff --stat <base>...HEAD` and the relevant diffs.
3. Write a short Spanish title, optionally prefixed with the area: `área: resumen`.
4. Write the body with exactly two sections and no extra text:

   ```markdown
   ## Qué cambia

   - Cambio observable 1.
   - Cambio observable 2.

   ## Por qué

   Motivo o problema que resuelve.
   ```

5. Create the PR:

   ```bash
   gh pr create --base <base> --head <branch> --title "<título>" --body "<body>"
   ```

6. Return the PR URL.

## Output Contract

Return only the PR URL and the Spanish title used.
