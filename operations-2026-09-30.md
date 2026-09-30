# TerraCore - Operations

> Last updated: 2026-09-30
> Source: `terracore-back/docs/DEPLOYMENT.md` on `origin/dev`, the GitHub Actions results of 2026-09-29 and 2026-09-30, and the round 5 and 6 notes.
> Hand-written: the daily sync does not touch this type. Nothing here was checked against the VPS itself.

Operational summary for whoever deploys or maintains TerraCore. The full reference and the commands are in `terracore-back/docs/DEPLOYMENT.md`; this document holds the known state at 2026-09-30, what is broken or pending, and what to verify on the VPS.

## Declared state at 2026-09-30

- Production: `https://terracoreapp.co`, Hostinger KVM VPS (IP `77.37.49.224`), Docker Compose (`db`, `web`, `nginx`, `scheduler`, `redis`, `celery`, `celery-beat`, `front`).
- According to the founder there are **no real users in production** and the plan is to start from scratch. That lowers the risk of several items below (stale Celery queue, tenants damaged by earlier behavior, expired-trial notices to old users), but it does not remove the need to test the whole deploy, rollback and restore path before the first customer.
- "From scratch" is not defined in any document. Emptying the production database or volumes is irreversible and is not part of any written procedure: agree on it explicitly before doing it.
- The VPS is shared with other projects of the organization. Any TerraCore deploy change must stay within its own containers, volumes, networks, ports, nginx sites, certificates and cron entries. Do not touch the global Docker daemon configuration, the firewall or another project's resources.

## How code reaches each environment

- **stg**: a push to `stg` triggers `cd-staging.yml`. It runs the `pytest` gate and then, over SSH, `deploy-stg.sh` from the path in the GitHub Actions variable `TERRACORE_STG_REPO_PATH`. The front publishes its image (`stg-<sha>`) to GHCR and sends a `repository_dispatch` `front-image-updated` to the back; `deploy-on-dispatch.yml` consumes it on a self-hosted runner on the VPS itself.
- **main (production)**: a push to `main` triggers `cd-production.yml` (`pytest` gate, then SSH and `deploy.sh` from `TERRACORE_REPO_PATH`); the front publishes `main-<sha>` and dispatches the same way. **Every `stg -> main` merge is a production deploy.**
- `deploy.sh` builds before tearing the old stack down, tags the previous image for rollback, dumps the database before migrating, runs `manage.py migrate --no-input` and checks `/api/v1/health/` at the end.
- The self-hosted runner `terracore-vps` (system user `gh-runner`, in the `docker` group, which is root-equivalent on the VPS) belongs only in the `deploy` job of `deploy-on-dispatch.yml`. Never put it in jobs that run on `pull_request`.
- Rollback: `rollback-main-2026-09-26.md`.

## What is broken or pending

- **Production deploy failed on 2026-09-30.** The `stg -> main` merges of that day triggered two deploys and both failed at once on the same cause, a path that does not exist on the VPS:
  - back `CD Production` (run 36673346893): the `pytest` gate passed, then the SSH step failed with `bash: line 1: cd: /home/deploy/terracore-back: No such file or directory` (SSH user `deploy`, host `77.37.49.224`).
  - `Deploy on Front Image Update` for `main` (run 36674013327, on the `terracore-vps` runner, machine `srv1980758`): `cd: /home/deploy/terracore-back/backend: No such file or directory`.
  - Result: the round 5 and 6 code and the new front image (`main-<sha>`, published to GHCR) are in the `main` branches but **not running in production**, and the migrations `finance` 0005 and `facilities` 0004 have not run there. The previous production run of the back (run 10, 2026-09-25) had failed as well; the last successful one is not recorded here.
  - `TERRACORE_REPO_PATH` is `/home/deploy/terracore-back`. Either the stack moved or that variable is stale. Find the real location first; the variable is changed in GitHub (Settings, Secrets and variables, Actions, Variables), not on the VPS.
- **Staging deploy broken (seen 2026-09-29).** `CD Staging` of the back fails in 2 seconds with `cd: /home/deploy/terracore-stg: No such file or directory` (`TERRACORE_STG_REPO_PATH`). The front dispatch deploy to stg also failed (run 36647262488). The last successful stg deploy of the back was on 2026-09-27. Same family of problem as production: both stack paths look stale.
- **`gh-runner` ACL on production not applied.** `DEPLOYMENT.md` marks as pending the `rwx` ACL on `/home/deploy/terracore-back/backend`. Without it, a dispatch with `environment: main` fails at the `sed -i` of `.env` even after the path is fixed.
- **`.env.stg` has `664` permissions** and holds secrets. It should be `640` with a read ACL only for `gh-runner`.
- **New migrations never rehearsed in stg.** `finance` 0005 (`supplier_tenant_name_live_uniq`) and `facilities` 0004 (`facility_tenant_name_live_uniq`) replace `unique_together` with partial constraints (`deleted_at IS NULL`). They are laxer, so applying them is safe on existing data; the reverse can fail if there is an active record and a deleted one with the same name in the same tenant (the detection SQL is in back #222). They never ran in stg because the deploy failed, so their first real run will be in production.
- **`deploy-stg.sh` only rebuilds and recreates `web` and `nginx`** (round 6 finding, `deploy-stg.sh` lines ~80-91). In stg, `celery`, `celery-beat` and `scheduler` may keep the image of the first deploy: the new `-Q` and the beat expiry do not arrive until an `up -d` recreates them. `deploy.sh` for production does recreate `web`, `scheduler`, `celery` and `celery-beat` on every deploy.
- **No verified health signal of stg** from the Claude environment: the outbound proxy rejects the `CONNECT` to `stg.terracoreapp.co`.

## Celery

- A single queue, `celery` (`CELERY_TASK_DEFAULT_QUEUE`). Before, the worker consumed `-Q default` and nothing published there, so monthly charges, trial expiry and scheduled cancellations were enqueued and never ran.
- Workers: local `-Q celery`; prod and stg `-Q celery,default` during the transition. Remove `default` only when `LLEN default` is 0 and no `PeriodicTask` row names `default`.
- Beat entries carry `expire_seconds` of 43200 (12 h): at most one live copy of each daily task. It only covers what beat publishes after the restart with that change; anything accumulated before does not expire.
- With real users, flushing the `celery` list once before starting the new worker is the founder's decision: a rejected charge leaves `next_billing_date` overdue and every extra copy of `charge_single_tenant` charges the card again. With no users or cards today it does not apply, but it does from the first customer. Daily idempotency of `charge_single_tenant` is still pending (see `open-findings-2026-09-30.md`).
- Read-only queries to inspect a running stack: the "Celery queues" section of `DEPLOYMENT.md`.

## Logs

- Web, scheduler, celery and celery-beat rotate with `json-file` (10 MB by 5 files) in prod and stg. `db`, `nginx`, `redis` and `front` do not rotate; the nginx access log is the one that grows most.
- Container logs are lost when containers are recreated on each deploy. The options to persist them are documented in `DEPLOYMENT.md` and none is implemented.
- Format: stdout with date, level and logger; `django.request` at ERROR level. A double payment with an active license is tagged `[BILLING_DOUBLE_PAYMENT]`.
- There is no error-tracking or external uptime service among the back dependencies (no Sentry in `requirements`) or documented in `DEPLOYMENT.md`.

## Backups

- Cron at 02:00 (`ops/install-cron.sh`, idempotent) runs `ops/backup-all.sh`: `pg_dump` and a tar of the media volume into `/opt/backups/{postgres,media}/{daily,weekly}/`, 7 daily and 4 weekly, log in `/var/log/terracore-backup.log`.
- Backups live only on the VPS disk. The offsite copy with `rclone` is implemented and switched off (`BACKUP_OFFSITE_ENABLED`).
- The documentation has no record of a restore test. Restore (`ops/restore-pg.sh`) only against a local or disposable database, never against production.

## What to verify on the VPS (read-only first)

1. Where the production and stg stacks really live, and which GitHub Actions variables must point there (`TERRACORE_REPO_PATH`, `TERRACORE_STG_REPO_PATH`).
2. Owner, permissions and ACL of `/home/deploy` and of each `backend/` for `gh-runner`; permissions of `.env` and `.env.stg`.
3. TerraCore containers up, their uptime against the last deploy, and that `FRONT_IMAGE_TAG` and `FRONT_IMAGE_TAG_STG` resolve in GHCR.
4. Runner `terracore-vps` online (it was on 2026-09-30, machine `srv1980758`).
5. Migrations applied in the production database (expected after a good deploy: `finance` 0005 and `facilities` 0004).
6. `LLEN celery`, `LLEN default`, the queues the worker consumes, and the `PeriodicTask` rows.
7. Backup cron installed, last backup, offsite on or off.
8. `/api/v1/health/` of production and the certificate expiry of `terracoreapp.co`.
9. Disk, memory and size of the TerraCore Docker logs.

## Before the first customer (open decisions)

- A full test on production or stg: signup, email confirmation, trial start, offline sync, plan change and a low-value payment with real Wompi.
- Production Wompi credentials and the webhook: the front keeps only `pub_test_*` locally; production keys never go in the repo and reach the front build as environment secrets of the CD.
- Transactional email of the back: today it is Gmail SMTP (password recovery, email confirmation, trial notices). The landing uses Brevo. Define a single provider and configure SPF, DKIM and DMARC for the domain.
- Offsite backups and a proven restore.
- Monitoring and alerts: there are none today.
- Access to `/lw-console/` and `/console/`: only through an SSH tunnel; the first superuser must be created if the database is recreated.
- The VPS is a single point of failure and shares the machine with other projects.
- Legal texts pending: the 90-day retention wording and the backup sentence in Privacy section 8.1.

## Landing (`terracore-page`)

The `#demo` form posts to `/api/lead` (a Vercel function) and stores in Supabase `public.leads`.

- Vercel, Production only: `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (mark Sensitive). Without them it answers 500 `server_misconfigured` and stores nothing. On Preview and local it answers 503 `storage_disabled` on purpose.
- Vercel, Production (optional): `BREVO_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` (a sender verified in Brevo). If any is missing the email is skipped and the lead is still stored.
- Vercel, Production and Preview (optional): `PUBLIC_GA_ID`, `MAIN_CTA_URL`, `CONTACT_WHATSAPP`, `PUBLIC_SITE_URL`.
- Supabase: run `supabase/leads.sql` once in the SQL editor (idempotent, no migration tool). It must leave `public.leads` with RLS on, no policies, no grants to `anon` or `authenticated`, and `unique (product, email)`.
- Check that `service_role` has `insert` on `public.leads` and send a test lead from production with your own email, deleting the row afterwards.
- Still to verify: that a new `sb_secret_...` key is also accepted as `Authorization: Bearer`.
