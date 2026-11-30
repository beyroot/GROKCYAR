# Security practices — GROKCYAR

This note describes defensive practices for this personal repository. Items under **In place** are based on what is observable in the tree or is a reasonable, standard practice already documented in the project. Items under **Planned** are not claimed as already implemented.

## In place

- Application auth invariant checks and unit tests exist (`npm run check:auth`, `npm test`, `npm run lint`).
- Decisions in `docs/DECISIONS.md` describe fail-closed behavior for invented model prices and for some payment UI when Telegram `initData` is present.
- Secrets must be supplied via environment variables or the host secret store, never committed as `.env` or key files.

## Planned (not yet true in this repository)

The following are intended commitments, not current facts, unless noted otherwise:

- Enable GitHub Dependabot (or equivalent) for dependency alerts and update pull requests
- Enable GitHub Secret Scanning and Push Protection where the plan allows
- Enable Private Vulnerability Reporting on the repository
- Add branch protection on the default branch (no force-push; reviews or status checks as the repo matures)
- Keep `SECURITY.md` current and replace `sbatoueii@gmail.com` with a monitored address
- Prefer least-privilege, environment-scoped tokens (deploy, bot, and cloud API keys) and rotate them if they are ever exposed

## Planned hygiene specific to this repository

- Expand `.gitignore` so it includes at least `node_modules/`, `.env`, and `.env.*` (the current file does not).
- Stop tracking the committed `node_modules` tree and republish the repo as source + lockfile only.
- Add a root README (drafted in this folder).

