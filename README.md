# GiroCode Generator

Free, privacy-first generator for **SEPA payment QR codes** (GiroCode / EPC QR,
spec **EPC069-12**). It runs entirely in your browser — payment details (IBAN,
name, amount, remittance) are never sent to any server.

> Status: **foundation / scaffold**. This repo currently ships a hello-world
> page that exercises the full build → CI → deploy pipeline. The EPC069-12
> payload generator and QR rendering land in follow-up issues.

Live site: **https://kalipoeth.github.io/girocodegenerator/**

---

## Stack decision

The generator is a **static-first, client-side web app**. There is no backend:
the site is a bundle of static files, and all payment-code generation happens in
the visitor's browser. This is a deliberate product decision — it makes our core
privacy promise ("your payment data never leaves your device") a _verifiable_
property of the architecture, not just a claim.

| Concern      | Choice                       | Why                                                                                                                                                                                      |
| ------------ | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language     | **TypeScript** (strict)      | Correctness is the product; strong typing guards the EPC payload rules.                                                                                                                  |
| UI framework | **Preact**                   | ~3 KB runtime → fast on low-bandwidth connections across the SEPA area. React-compatible API (future hires keep React mental model; `preact/compat` if a React-only lib is ever needed). |
| Build tool   | **Vite**                     | Fast dev server, first-class TS, outputs plain static files deployable anywhere.                                                                                                         |
| Tests        | **Vitest** (jsdom)           | Vite-native, fast; the same runner will host the EPC069-12 spec-example tests.                                                                                                           |
| Lint/format  | **ESLint (flat) + Prettier** | Consistent, reviewable code for the next hires.                                                                                                                                          |
| Hosting      | **GitHub Pages**             | Free static hosting with a real URL; production + per-PR previews via GitHub Actions. See [Deploy](#deploy).                                                                             |

No analytics, trackers, or third-party runtime scripts are bundled. Keeping the
runtime dependency surface tiny is itself a trust/security feature.

## Project structure

```
.
├─ index.html              # App entry (loads /src/main.tsx)
├─ src/
│  ├─ main.tsx             # Mounts the Preact app
│  ├─ lib/                 # Framework-agnostic logic (EPC069-12 lives here)
│  │  └─ appInfo.ts
│  ├─ ui/                  # Components + styles
│  │  ├─ App.tsx
│  │  └─ styles.css
│  └─ vite-env.d.ts
├─ tests/                  # Vitest suites (spec-example tests go here)
├─ .github/workflows/      # ci.yml, deploy.yml, preview.yml
├─ vite.config.ts
├─ tsconfig.json
└─ eslint.config.js
```

## Local development

Requires **Node 20+**.

```bash
npm install       # install dependencies
npm run dev       # start the dev server (http://localhost:5173)
```

### Quality gates (what CI runs)

```bash
npm run lint          # ESLint
npm run format:check  # Prettier (use `npm run format` to auto-fix)
npm run typecheck     # tsc --noEmit (strict)
npm test              # Vitest (single run)
npm run build         # typecheck + production build into dist/
```

`npm run test:watch` runs Vitest in watch mode during development.

## CI

Every push and pull request runs **`.github/workflows/ci.yml`**: install → lint
→ format check → typecheck → test → build. The build must be green before
merging.

## Deploy

Hosting is **GitHub Pages**, served from the `gh-pages` branch. Two workflows
manage it:

- **Production** — `deploy.yml` runs on every push to `main`, builds with
  `VITE_BASE=/girocodegenerator/`, and publishes `dist/` to the root of
  `gh-pages`. Result: <https://kalipoeth.github.io/girocodegenerator/>.
- **Preview** — `preview.yml` runs on every pull request, builds with a
  PR-scoped base path, and publishes to `gh-pages` under
  `pr-preview/pr-<N>/`. The action posts the preview URL as a PR comment and
  removes the preview when the PR is closed. Result:
  `https://kalipoeth.github.io/girocodegenerator/pr-preview/pr-<N>/`.

### One-time Pages setup

In the repo: **Settings → Pages → Build and deployment → Deploy from a branch →
`gh-pages` / `(root)`**. (Done during initial setup via `gh api`.)

### Manual / rollback

- Re-run production: **Actions → Deploy (production) → Run workflow**
  (`workflow_dispatch`), or push to `main`.
- Rollback: revert the offending commit on `main` and let `deploy.yml` redeploy,
  or `git revert` the corresponding commit on `gh-pages`.

### Portability

Because the output is plain static files (`npm run build` → `dist/`), the site
can be moved to Cloudflare Pages, Netlify, Vercel, or any static host with no
code changes — only the deploy workflow and `VITE_BASE` would change. If we
adopt a company GitHub org or a custom domain, migration is a config change.

## License

MIT — see [LICENSE](./LICENSE).
