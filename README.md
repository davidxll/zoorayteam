# Home Automation

This Angular 20 frontend has two main sections.

- [Pandaemonium](http://localhost:4200/pandaemonium) opens the recipe list and includes a recipe editor, ingredients, a weekly menu, and a shopping cart.
- [Fox Hound](http://localhost:4200/fox-hound) opens the books view and includes pages for patrons and libraries.

## Run locally

Use Node.js 22.12+ in the 22.x series to match CI. Run these commands from the repository root.

```sh
npm ci
npm run start:dev
```

Open [localhost:4200](http://localhost:4200). Angular CLI runs Vite for development and uses esbuild for production bundles.

### Connect the API

Authentication and recipe requests need a separate backend. By default, the development proxy forwards requests to `http://localhost:8080` and strips the `/api` prefix.

| Frontend path | Backend path |
| --- | --- |
| `/api/auth` | `/auth` |
| `/api/recipe-book` | `/recipe-book` |

If your backend runs elsewhere, change `target` in [proxy.conf.json](proxy.conf.json) and restart the development server. Use `npm start` to serve the UI without the proxy.

## Build and test

| Command | What it does |
| --- | --- |
| `npm run build` | Creates an optimized build in `dist/browser/` that uses `https://api.serodev.com`. |
| `npm run build:pages` | Builds for `/zoorayteam/` with hash routing in `dist/browser/`. |
| `npm run watch` | Rebuilds the development bundle when files change. |
| `npm test` | Starts the Karma test runner with Jasmine and Chrome. |

The repository currently contains no `*.spec.ts` test files.

## Publish to GitHub Pages

1. In the repository, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
2. Push to `main` or run **Deploy to GitHub Pages** from the Actions tab. The workflow reads the site's base path from GitHub and deploys with the built-in token.
3. Open the URL shown by the deployment. The default Pandaemonium link is [davidxll.github.io/zoorayteam/#/pandaemonium](https://davidxll.github.io/zoorayteam/#/pandaemonium). The hash keeps refreshes on the static entry page.

Pages hosts only the frontend. For authentication and recipe requests, the production API must allow the published site's origin (by default `https://davidxll.github.io`) through CORS.
