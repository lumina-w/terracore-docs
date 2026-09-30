# TerraCore - Developer Guide

> Last updated: 2026-09-30
> Source: `origin/dev` of terracore-back, terracore-front and terracore-page, and the round 5 and 6 remediation work (2026-09-29 and 2026-09-30).
> Hand-written: `docs-sync.config.yml` does not list this type under `managed`, so the daily sync does not touch it. If it contradicts the code or a repo `CLAUDE.md`, the code and the `CLAUDE.md` win.

What to know to work in `terracore-back`, `terracore-front` and `terracore-page` without repeating the mistakes of rounds 5 and 6.

## Where things live

- Working rules of each repo: `CLAUDE.md` at the root of `terracore-back`, `terracore-front` and `terracore-page`. Read it before touching code.
- API contract and error format: `terracore-back/docs/API.md`.
- VPS operation, deploy, backups, Celery queues: `terracore-back/docs/DEPLOYMENT.md` and, in this repo, `operations-2026-09-30.md`.
- Open technical debt and risks: `open-findings-2026-09-30.md`.
- History of the remediation rounds: `COORDINACION-REMEDIACION-*.md` (closed, not edited).
- Manual rollback of `main`: `rollback-main-2026-09-26.md`.
- Organization-wide docs (`git-flow`, `secrets-organizacion`, `dev-agent`): repo `lumina-w/luminaw-docs`.

## Branch flow and promotions

- Flow `dev -> stg -> main`. All work starts from `dev`, on a branch named `<type>/<short-kebab-case-description>`, with one PR per task against `dev`. Branch names never start with `claude/`.
- Merging into `dev` is automatic: `automerge-dev.yml` arms a squash merge and GitHub completes it once the required checks are green and the branch is up to date. Nobody pushes directly to `dev`, `stg` or `main`.
- `dev -> stg` is opened and merged by `promote-dev-to-stg.yml` (daily cron at 10:00 UTC, sometimes hours late; it can also be dispatched by hand with `workflow_dispatch`).
- `stg -> main` is merged by a person, always by hand. **A merge into `main` deploys to production** (`cd-production.yml`), so it is not a formality.
- `dev`, `stg` and `main` have disjoint histories. "Equal" means same content: `git diff --name-only origin/stg origin/dev` is empty. Do not merge or reset them to "fix" that.
- `terracore-docs` has only `main`. Its changes go through a PR against `main`, merged by hand.

## Known CI and promotion pitfalls

- **Single shared runner.** CI jobs run on `[self-hosted, build, lumina-w]`: one job at a time for the whole organization. On 2026-09-30 the queue reached about 30 minutes per job.
- **Deadlock of the `promote` job.** `promote / promote` runs on that same runner and, in its "Wait for required checks" step, waits for checks of the promotion PR that also need that runner. If it starts before those checks finish, it holds the only runner and nothing moves (seen in front and page on 2026-09-30, more than 50 minutes without progress).
  - Symptom: `promote / promote` in progress, PR checks queued, nothing running.
  - What worked: cancel the promote run, open the `dev -> stg` PR by hand (title `chore(deploy): promote dev to stg`), wait until **all** its checks are complete and green with nothing queued, and only then dispatch `promote-dev-to-stg.yml`. The workflow reuses the open PR and merges it. Never merge `stg` by hand.
  - The root fix is pending in `lumina-w/agents` (`shared-promote-dev-to-stg.yml`): the job should not hold the runner while it waits.
- **`dev` requires "up to date".** After each merge, updating the branch of the next PR restarts its checks. Do it only when that PR is otherwise green. A red `ci / gate` on a replaced head is a cancelled run, not a failure.
- **Other sessions move `dev`** (Dependabot, agents, people) while you promote. Before opening the `stg -> main` PR, repeat `git fetch origin dev stg` and `git diff --name-only origin/stg origin/dev` in every repo. If `dev` moved, repeat the promotion cycle.
- **Push `commitlint`** checks every commit that lands on `dev`. A footer line longer than 100 characters in a squash message fails `footer-max-line-length` (it happened with front #200). It is not a required check, but it leaves the commit red: keep PR and commit body lines at 100 characters or less.
- **PR title** in Conventional Commits, in English, with a mandatory scope and no em dash. It is what remains in `dev` after the squash.

## How to test

- Back: `make test`, `ruff check .` and `black --check .` from the repo root, `python manage.py check` and `makemigrations --check --dry-run` if you touched models.
  - CI runs PostgreSQL; locally it may run SQLite. The differences are real: `DatabaseScheduler.sync()` calls `close_old_connections()`, which inside the pytest-django transaction closes the connection on PostgreSQL but not on SQLite. The beat tests patch that call in a fixture. If you touch sync, billing or beat, run those tests against a local PostgreSQL 16 before opening the PR.
  - To register tasks in an isolated Celery app in a test, use `shared=False`; with the default they leak into the project app.
- Front: `npm run format:check`, `lint`, `test`, `build` and `type-check`. Guards and sync are tested with the real router (`<App />`) and a fake Dexie; see `src/test/routeGuardsSession.test.tsx` and `src/test/saludOffline.test.tsx` as models.
- Page: `pnpm run format:check`, `lint`, `typecheck`, `test` and `build`; `test:e2e` if you touch markup, navigation or the lead form. In the Claude sandbox `pnpm run test:e2e` does not launch the browser (the installed Chromium is not the build Playwright expects): use a temporary config that points to the installed Chromium.
- Practice from rounds 5 and 6: a fix PR must bring tests that **fail without the change**. Each PR states how many fail against `dev` and how many are only regression guards.

## Domain conventions that came out of the rounds

### Facilities
- New listing over a model with `facility`: pass it through `facilities.services.scope_to_permitted_facilities(qs, user)` in addition to the tenant filter (security rule 11 of the back `CLAUDE.md`).
- Writable FK to a facility: use `PermittedFacilityField` (`core/fields.py`), not `PrimaryKeyRelatedField`. It rejects facilities the user cannot use (`facility_not_permitted`) and soft-deleted ones (`facility_deleted`); keeping the facility the record already had is accepted.
- A "restricted user" is anyone with at least one `UserFacilityPermission` row. An admin without rows writes to every facility. Creating without a facility is allowed.
- Purchases and losses (finance) already go through `PermittedFacilityField`.
- Known gap: see `open-findings-2026-09-30.md`, `supply_used` in health.

### Stock and inventory
- "Low stock" has a single criterion: strict `<` (`Supply.low_stock_q()`, `is_low_stock`). A supply exactly at its minimum counts as "ok".
- Deleting a vaccine, through REST or through a `/sync/` push, returns the stock of the `supply_used` supply. The per-dose discount for the Vacuna category is done by the front (`useInsumos().adjust`) and the back does not return it on delete.
- Bulk delete of supplies, batches and animals: Admin only, with one `log_action` per record.
- Imports do not return `str(e)`: use the `IMPORT_ROW_ERROR` constant (`inventory/services.py`) and `logger.exception`.
- `PATCH /inventory/movements/{id}/` validates `reason` and `nota` together (`validate_movement_update`).

### Offline sync
- `POST /sync/`: `rejected[]` carries `record=None` for tools outside the plan; an absolute `quantity` from an old client (its `updated_at` is older than the server's) is not applied and the record comes back in `conflicts`.
- Discounting stock bumps `updated_at` but not `version`.
- Front: rejections are stored in the Dexie table `sync_rejections` (version 2) and only offer "Descartar". Dexie version 3 removed `attempts` and `last_error` from the outbox. A full pull (without `last_sync`) deletes the local rows the server no longer returns; it runs once a day and when the user's own facility permissions change.
- Crops are not offline-first (`sync/` does not include them).

### Trial, billing and licenses
- `Tenant.trial_ends_at` is the signup date plus 14 days, both for registration without a license and for Google signup. Gating reads `Tenant.plan`; there is no `trial` plan.
- Day 14 without a card: the tenant stays `active=True`, `billing_status="trial"`, read-only through `TrialExpiredMiddleware`. `check_expired_trials` only processes tenants with a card.
- `check_trial_notifications` runs at 04:00 America/Bogota from `CELERY_BEAT_SCHEDULE`.
- With an active license (`has_active_license`), deleting the card does not change the state and a late Wompi payment does not touch the tenant; it is flagged `[BILLING_DOUBLE_PAYMENT]` in the log.
- Use `timezone.localdate()`, not `date.today()`.
- Front: the read-only and "card missing" rules live in `src/lib/trial.ts` (`isTrialReadOnly`, `trialNeedsCard`); an admin with an expired trial sees `TrialBanner`, not an overlay.

### Front guards and copy
- `ProtectedRoute` is its own file (`components/layout/ProtectedRoute.tsx`) and wraps `PlanRoute` and `OperationRoute`. `/usuarios` uses `AdminRoute`.
- `/sedes`, `/suscripcion` and `/finanzas` deliberately have no admin guard: the back allows reads for every role and those screens already render read-only for non-admins.
- The detail of a tool notification answers 403 on the Semilla plan; the front tells it apart by the 403 status (`module_not_available` does not travel in the body).
- All UI copy uses tuteo (tú), never voseo. The landing never uses an em dash in interface text.

### Celery
- A single queue, `celery` (`CELERY_TASK_DEFAULT_QUEUE`). If you add another, add it to `-Q` in the three compose files in the same change; `tests/test_celery_queues.py` fails if something goes to a queue no worker consumes.
- With `DatabaseScheduler` only `expire_seconds` works in beat entries (43200 = 12 h); `expires` in the options is silently dropped.
- Operational details: `operations-2026-09-30.md`.

## Before opening a PR

1. Branch from an up-to-date `dev`, one PR per task, base `dev`, not a draft.
2. Body in English with `## What`, `## Why`, `## Test plan` and `## Not verified`; tick `[x]` only what you ran, with the command and its result.
3. If you touch dependencies, migrations, models, endpoints, routes, environment variables, commands or CI: update the repo `CLAUDE.md` and `docs/API.md` or `docs/DEPLOYMENT.md`.
4. Never touch `.env`, secrets or `secrets.*` values; never run `deploy.sh` or destructive `ops/` commands against a database that is not local.
5. Documents in this repo are written in English, named `<type>-YYYY-MM-DD.md`, and start with a `Last updated` line.
