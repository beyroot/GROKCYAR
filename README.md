# GROKCYAR

Personal **CryptoYar** (کریپتویار) web application workspace, published from a Grok Build / App Builder environment.

CryptoYar is an educational Persian crypto market app. This repository holds the application source (`src/`, `server/`, `scripts/`), Vite / TanStack Start configuration, and related assets. A public deployment associated with this work is [mycryptoyar.grok.me](https://mycryptoyar.grok.me).

This is **not** financial advice and is **not** a live brokerage. Market figures are computed in application code; model output is not allowed to invent prices.

## Stack (observable in this repo)

- TanStack Start / Router, React, Vite, Tailwind
- better-auth
- PostgreSQL client plus PGlite for local/dev paths
- lightweight-charts and related UI
- Node scripts for preview, migrations, and auth invariant checks (`npm run check:auth`, `npm test`, `npm run lint`)

## Status notes

- There was no root `README.md` in the repository when this draft was prepared.
- The checked-in `.gitignore` is minimal and **`node_modules` is currently tracked**. Cleaning that up (and ignoring `.env`) is a planned hygiene fix; do not treat the committed dependency tree as the intended source layout.
- The private sibling workspace `beyroot/grokcyab` already ignores `node_modules/` and `.env`.

## Development

Requires Node.js (see `package.json` for scripts).

```bash
npm ci
npm run lint
npm test
npm run check:auth
npm run dev
```

## Security

Please report vulnerabilities privately. Do not open a public issue for security reports.

See [SECURITY.md](SECURITY.md) for supported versions, GitHub Security Advisories, response timelines (acknowledgement within 48 hours, initial assessment within 7 days), scope, safe harbor, and contact details.

This project is a personal system owned by Soroush Batouei. Security work on it is defensive and limited to his own repositories and deployments.

Secrets belong in environment variables or the host secret store, never in git. Copy a local `.env` from a template if one is added; do not commit it.
