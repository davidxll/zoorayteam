# Google TypeScript Style Guide compliance plan

Align the application with [Google’s TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html) while preserving Angular 22 conventions, the current UI, lazy loading, saved recipe books, and GitHub Pages compatibility.

The initial review covered 44 TypeScript files. The configured type check passed. Enabling strict property initialization exposed 23 errors, and a separate check with native class field semantics exposed five. The review also reproduced a stale recipe name after a combined recipe and weekly menu edit.

## Implementation sequence

| Phase | Priority | Estimated effort |
| --- | --- | --- |
| 1. Establish coding standards | High | 1–2 hours |
| 2. Restore strict TypeScript checks | High | 2–3 hours |
| 3. Standardize code style | High | 1–2 hours |
| 4. Improve application architecture | Medium | 3–5 hours |
| 5. Add regression tests | High | 3–5 hours |
| 6. Enforce checks in CI | High | 1–2 hours |
| **Total** | | **11–19 hours** |

Keep each phase independently reviewable. Separate mechanical formatting from behavior changes. Run the available checks after each phase and exercise affected routes in the browser. Add a regression test alongside each behavior fix whenever the test runner is available.

## Phase 1 — Establish coding standards

- [ ] Use the Node.js version in `.nvmrc` and npm 11. Resolve the local NVM trust issue before installing dependencies.
- [ ] Document the adopted conventions in [AGENTS.md](AGENTS.md) and responsibilities in [INSTRUCTIONS.md](INSTRUCTIONS.md).
- [ ] Align `.editorconfig`, Prettier, and ESLint. Use Angular and TypeScript lint rules and let Prettier handle formatting.
- [ ] Add `format`, `format:check`, `lint`, and `typecheck` npm scripts. Scope them to maintained files and exclude generated output in `dist/` and `.angular/`.
- [ ] Record the initial findings before applying automated fixes.

### Adopted conventions

These conventions combine Google’s guidance with Angular and repository-specific choices. The print width is a formatting preference.

| Topic | Convention |
| --- | --- |
| Formatting | UTF-8, two spaces, single quotes in TypeScript, semicolons, multiline trailing commas, final newline |
| Print width | Aim for 80 characters where practical |
| Classes and interfaces | PascalCase |
| Methods and variables | camelCase |
| Global immutable constants | CONSTANT_CASE |
| Filenames | Angular kebab-case with existing feature suffixes |
| Exports | Named exports |
| Dependencies | Private and readonly where applicable |
| Types | Avoid explicit `any` and justify necessary assertions |
| Plain data models | Prefer interfaces |
| Visibility | Omit redundant `public` and limit access to implementation details |

## Phase 2 — Restore strict TypeScript checks

- [ ] Resolve the 23 property initialization errors. Initialize collections and form state explicitly and represent loading states accurately.
- [ ] Resolve the five class field initialization errors in Fox Hound. Initialize injected dependencies before fields that use them.
- [ ] Enable `strictPropertyInitialization` and `useDefineForClassFields` in `tsconfig.json`.
- [ ] Preserve strict TypeScript and Angular template checks, unused symbol checks, return checks, switch fallthrough checks, and consistent filename casing.
- [ ] Replace explicit `any` and unnecessary assertions. Give alert object literals an `AlertMessage` annotation and type the timeout handle with `ReturnType<typeof setTimeout>`.
- [ ] Verify both compiler options together with `npm run typecheck` and `npm run build`.

## Phase 3 — Standardize code style

- [ ] Normalize imports, exports, quotes, semicolons, whitespace, and indentation across the TypeScript sources.
- [ ] Add braces to control flow statements and mark fields that are never reassigned as `readonly`.
- [ ] Restrict internal methods and properties while preserving Angular template access.
- [ ] Remove redundant annotations where inference is clear. Replace unjustified non-null assertions with explicit checks.
- [ ] Clarify ambiguous names, remove obsolete comments and unused code, and document non-obvious behavior.
- [ ] Review the formatting diff separately and verify that inline templates and SCSS still render correctly.

## Phase 4 — Improve application architecture

Keep standalone components grouped by feature in `src/app/modules/`, reusable UI in `src/app/shared/`, routes in `src/routes/`, and global styles in `src/styles/`.

| Layer | Responsibility |
| --- | --- |
| Components | Presentation, user interaction, and view state |
| Services | Business logic, coordination, and persistence |
| Models | Domain contracts and data structures |
| Utilities | Pure, reusable functions |
| Directives | DOM behavior and third-party integrations |
| Routes | Navigation and lazy loading |
| Shared UI | Feature-independent controls and notifications |

### Shared

- [ ] Encapsulate alert emission and standardize dependency injection.
- [ ] Clear pending timers and release subscriptions when the alert component is destroyed.

### Pandaemonium

- [ ] Convert data-only classes to interfaces where appropriate. Preserve ingredient defaults when constructing new entries.
- [ ] Consolidate duplicated success notifications.
- [ ] Save recipe and menu edits in one `RecipeBookService.update()` call. Resolve scheduled recipe names by ID against the updated book before writing.
- [ ] Validate persisted data before using it. Preserve `pandaemonium.recipe-book.v1` and load the seed only when the key is absent.
- [ ] Keep drafts isolated so cancelling leaves the saved book unchanged.

### Fox Hound

- [ ] Review dependency initialization and readonly fields after Phase 2.
- [ ] Verify AG Grid renderer creation, refresh, and destruction. Remove unnecessary assertions.
- [ ] Keep ID-based joins and in-memory alignment edits in `FoxHoundStateService`.

### Paper Sand

- [ ] Guard DOM access and verify that resize observers disconnect on replacement and destruction.
- [ ] Clarify page-generation types and document how the layout algorithm determines how much text fits.
- [ ] Preserve deterministic page generation, key reservation, and the in-memory fallback.

## Phase 5 — Add regression tests

- [ ] Configure an Angular-compatible test runner and a non-interactive `npm test` command for CI.
- [ ] Automate the business logic checks below and exercise the affected screens in a browser.

| Area | Expected behavior |
| --- | --- |
| Recipe book | A fresh browser profile loads the seed. Cancel discards edits. Save survives reload. Existing saved books remain readable. |
| Recipes | Create, edit, and delete operations keep ingredient and menu references consistent. |
| Weekly menu | Rename the seed recipe and add it to Tuesday lunch in one save. Monday and Tuesday lunch show the new name after reload. |
| Shopping cart | Scheduling a recipe twice doubles matching quantities and keeps different units separate. |
| Fox Hound | Books, patrons, and libraries agree by ID. Alignment edits disappear on reload. |
| Paper Sand | The same key produces the same page. Successive reservations produce distinct keys. |
| Alerts | Dismissal, replacement, timeout, and destruction leave no stale timers or subscriptions. |
| Routing | All three lazy features load locally and under the configured GitHub Pages base path with hash routing. |

## Phase 6 — Enforce checks in CI

- [ ] Add the following checks to [the deployment workflow](.github/workflows/build-test-deploy.yaml) before publishing.
- [ ] Preserve the existing checks for the configured base URL, script and style bundles, and recipe JSON.

```sh
npm ci
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run build:pages
```

## Definition of done

- [ ] TypeScript and Angular templates compile without errors with both stricter compiler options enabled.
- [ ] Formatting checks pass and ESLint reports no errors or warnings.
- [ ] No unjustified `any` types or assertions remain.
- [ ] Automated tests and both builds pass.
- [ ] Browser checks confirm the existing appearance, lazy routing, saved book compatibility, and corrected menu behavior.
- [ ] Documentation reflects the adopted conventions and CI enforces the automated checks before deployment.
