# Project architecture and folder guide

This Angular 22 single-page application runs entirely in the browser. Start with the route for the screen you are changing, then follow the component's injected services to find who owns the data. See [AGENTS.md](AGENTS.md) for setup, coding conventions, and build checks.

## Repository map

The tree shows the main source directories and selected entry points. Paths are relative to the repository root.

```text
.
├── .github/workflows/build-test-deploy.yaml   GitHub Pages build and deployment
├── angular.json                               Build targets, assets, and global styles
├── package.json                               npm scripts and dependencies
├── tailwind.config.js                         Tailwind configuration
├── assets/
│   ├── icons/                                 SVG icons
│   ├── img/                                   Images and backgrounds
│   └── mock/                                  Recipe and library JSON fixtures
└── src/
    ├── index.html                             Browser entry document
    ├── main.ts                                Angular bootstrap and providers
    ├── routes/                                Root and feature route tables
    ├── styles/                                Global SCSS and route themes
    └── app/
        ├── app.component.ts                   Navigation, router outlet, and alerts
        ├── shared/                            Alerts and reusable book link
        └── modules/
            ├── home/                          Landing page
            ├── fox-hound/                     Catalog state, grid, and alignment picker
            ├── pandaemonium/
            │   ├── recipe-book.service.ts     Shared recipe book storage
            │   ├── ingredients/               Ingredient list and toolbars
            │   ├── recipes/                   Recipe list, editor, and selectors
            │   ├── weekly-menu/               Schedule and daily meal views
            │   └── shopping-cart/             Ingredient totals and shopping list
            └── paper-sand/                    Generated book pages and page keys
```

## Startup and routing

[main.ts](src/main.ts) bootstraps the standalone [AppComponent](src/app/app.component.ts) and provides the HTTP client and router. The shell stays mounted while Angular renders the active screen in its router outlet. The `modules/` folders group standalone components by feature.

| Entry route | Route definition | What loads |
| --- | --- | --- |
| `/` | [app.routes.ts](src/routes/app.routes.ts) | The eagerly imported home component |
| `/fox-hound` | [fox-hound.routes.ts](src/routes/fox-hound.routes.ts) | Lazy routes for `books` (default), `patrons`, and `libraries`. All three use `FoxHoundComponent` with different route data. |
| `/pandaemonium` | [pandaemonium.routes.ts](src/routes/pandaemonium.routes.ts) | A lazy feature shell with child routes for `recipe` (default), `recipe/:id/edit`, `ingredients`, `weekly-menu`, and `shopping-cart`. |
| `/paper-sand` | [app.routes.ts](src/routes/app.routes.ts) | The router lazy-loads `PaperSandComponent` directly. |

For a new Pandaemonium screen, register the child before the wildcard redirect. For a new top-level navigation item, update both mobile and desktop links in the shell. Use router links and relative asset paths so the same code works with local path routing and GitHub Pages hash routing under a configurable base path.

## Feature boundaries and data flow

### Pandaemonium

Recipe, ingredient, and menu services share [RecipeBookService](src/app/modules/pandaemonium/recipe-book.service.ts). It reads `pandaemonium.recipe-book.v1` from local storage or clones the seed from `assets/mock/recipe-book.json` when the key is absent. Keep drafts isolated and use `update()` to save the complete book. Check existing saved books as well as fresh seed data when changing a model.

[ShoppingCartService](src/app/modules/pandaemonium/shopping-cart/shopping-cart.service.ts) looks up each scheduled lunch and dinner by recipe ID and sums amounts by ingredient name and unit. If totals look wrong, check the menu references and units first. A useful check is to schedule one recipe twice and verify that matching amounts double while different units stay separate.

### Fox Hound

[FoxHoundStateService](src/app/modules/fox-hound/fox-hound-state.service.ts) joins `books.json`, `patrons.json`, and `libraries.json` from `assets/mock/` by ID. It derives rows for each section and keeps alignment edits in memory. A full reload clears those edits.

Keep row calculations in the state service. The grid directive passes section, rows, and search inputs to its own `FoxHoundGridService` instance. Change AG Grid rendering and column behavior there. After changing a join, check all three sections against the same book and borrower.

### Paper Sand

[SandKeyService](src/app/modules/paper-sand/sand-key.service.ts) reserves page keys using Web Locks when available and tracks the last key in `paper-sand.last`, with an in-memory fallback. [makePage](src/app/modules/paper-sand/sand.util.ts) generates text and artwork from a key. Keep generation separate from page layout so the same key produces the same content.

## Styling and assets

Keep feature-specific styles beside the component. [main.scss](src/styles/main.scss) loads Tailwind, shared controls, papyrus styles, and route themes. Check [angular.json](angular.json) when an asset exists locally but is missing from the build. Its asset rules exclude selected images from the published output.

## Implementation responsibilities

Components own interactions and view state. Services coordinate business logic and persistence. Models define data contracts, utilities contain pure functions, and directives manage DOM integrations. Keep navigation and lazy loading in routes and feature-independent controls and notifications in shared UI.

Before automated fixes, ESLint reported 130 errors and Prettier flagged 53 files across the full source tree. Formatting checks cover maintained TypeScript and tooling scripts. The initial review of 44 TypeScript files found 23 uninitialized properties, five dependency ordering errors under native class fields and a stale menu name after a combined save. Save the recipe and menu together and resolve meal names by ID before writing. Invalid stored books must never be overwritten with seed data.
