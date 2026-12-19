# Working in this repository

This is an Angular 22 frontend. It loads JSON from `assets/mock/` and runs without an API server.

## Local development

Use the Node.js version pinned in `.nvmrc` and npm 11. Run commands from the repository root.

- Install locked dependencies with `npm ci`.
- Start the development server with `npm run start:dev` and open http://localhost:4200.
- Edit source files in `src/` and `assets/`. Leave generated files in `dist/` and `.angular/` alone, including the tracked verification bundles.

## Code conventions

- Follow `.editorconfig` with two-space indentation, single quotes in TypeScript, and a final newline. Keep TypeScript and Angular template checks strict.
- Follow the existing standalone component pattern with inline templates and SCSS. Keep feature code in `src/app/modules/<feature>/` and reusable UI in `src/app/shared/`. Global styles start in `src/styles/main.scss`.
- Define routes in `src/routes/`. Preserve lazy loading for Pandaemonium, Fox Hound, and Paper Sand.
- Use Angular router links and relative asset URLs such as `assets/mock/books.json`. GitHub Pages serves the app under a configurable base path. `src/main.ts` enables hash routing for Pages builds.

## Data and state

- Pandaemonium's `RecipeBookService` reads `assets/mock/recipe-book.json` only when the browser has no saved book. Preserve compatibility with `pandaemonium.recipe-book.v1` in local storage. Keep edits isolated until save so cancelling leaves the book unchanged.
- Fox Hound's `FoxHoundStateService` joins books, libraries, and patrons by ID. Keep those references consistent when editing fixtures. Alignment edits live in memory.

## Verification

- Run `npm run build` for application changes. The production output is in `dist/browser/`.
- Run `npm run format:check`, `npm run lint` and `npm run typecheck`. Exercise affected routes in the browser. For recipe changes, use a fresh browser profile to check seed data, cancel an edit, then save an edit and reload to verify persistence.
- For routing, asset, or deployment changes, also run `npm run build:pages`. The default base path is `/zoorayteam/`. CI overrides it in `.github/workflows/build-test-deploy.yaml` and checks the built base URL, script and style bundles, and recipe JSON.

## TypeScript style

Use PascalCase for classes and interfaces, camelCase for members and variables, CONSTANT_CASE for immutable globals and Angular kebab-case filenames with feature suffixes. Prefer named exports and interfaces for plain data. Use braces, omit redundant public modifiers and inferred types, keep injected dependencies private and readonly, and limit template members to protected where possible. Avoid explicit any and document necessary assertions. Use `npm run format` for Prettier's 80-column target, semicolons and multiline trailing commas.
