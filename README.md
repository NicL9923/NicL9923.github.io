# Nicolas Layne | Portfolio

An overview of my career of building things

## Tech Stack

- **Framework**: React 19 with TypeScript 7
- **Build Tool**: Vite 8
- **UI Library**: shadcn/ui + Tailwind CSS
- **Code Quality**: Oxlint with tsrs type checks and React Compiler correctness rules, Oxfmt, Husky

## Development

Use the CI version in [`.node-version`](.node-version) or another Node.js release allowed by [`engines.node`](package.json). If installation reports `EBADENGINE`, check the Node.js version in `npm version` as well as `node --version`. A system npm launcher can use a different runtime.

```sh
npm ci
npx playwright install --only-shell chromium
npm run format:check
npm run lint
npm test
```

`npm run build` type-checks with the TypeScript 7 compiler, builds the client, then prerenders the page into `dist/index.html` with `scripts/prerender.ts`. Crawlers, link previews, and visitors without JavaScript get the full content, and the browser hydrates it. `npm run dev` skips the prerender and renders on the client.

`npm test` builds, then runs the Playwright suite in `tests/e2e` against `vite preview` on port 4391. It covers the static HTML, theme handling, navigation, and an axe WCAG 2.2 AA scan in both themes at desktop and mobile widths. The scan also measures contrast from pixels for text axe cannot judge, such as text on gradients.

To regenerate the social image offline, see [repo tools](.agents/tools/README.md).

## Deployment

Pull requests run formatting, lint, build, and the Playwright suite. A push to `main` runs the same checks, then deploys to GitHub Pages.
