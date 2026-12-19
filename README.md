# Home Automation

This Angular 22 frontend has two main sections.

- [Pandaemonium](http://localhost:4200/pandaemonium) opens the recipe list and includes a recipe editor, ingredients, a weekly menu, and a shopping cart.
- [Fox Hound](http://localhost:4200/fox-hound) opens the books view and includes pages for patrons and libraries.

## Run locally

Use the Node.js 26 LTS version pinned in `.nvmrc` with npm 11 to match CI. Run these commands from the repository root.

```sh
npm ci
npm run start:dev
```

Open [localhost:4200](http://localhost:4200). Angular CLI runs Vite for development and uses esbuild for production bundles.

### Recipe data

The app loads [sample recipes and a weekly menu](assets/mock/recipe-book.json) from static assets. Edits stay in local storage for the current browser and origin. To reset to the sample data, remove the local storage key `pandaemonium.recipe-book.v1` and reload.

The shopping cart totals ingredients by name and unit across scheduled meals. With no inventory data, it lists all required ingredients as needed.

## Build

| Command | What it does |
| --- | --- |
| `npm run build` | Creates an optimized build in `dist/browser/`. |
| `npm run build:pages` | Builds for `/zoorayteam/` with hash routing in `dist/browser/`. |
| `npm run watch` | Rebuilds the development bundle when files change. |

## Publish to GitHub Pages

Pull requests targeting `main` build and smoke-test the site without publishing it.

1. In the repository, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
2. Push to `main` or run **Deploy to GitHub Pages** from the Actions tab. The workflow reads the site's base path from GitHub and deploys with the built-in token.
3. Open the URL shown by the deployment. The default Pandaemonium link is [davidxll.github.io/zoorayteam/#/pandaemonium](https://davidxll.github.io/zoorayteam/#/pandaemonium). The hash keeps refreshes on the static entry page.

No separate API server is required.
