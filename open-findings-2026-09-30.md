# TerraCore - Open Findings

> Last updated: 2026-10-01
> Source: agent notes of remediation rounds 5 and 6, checked against `origin/dev` of terracore-back, terracore-front and terracore-page on 2026-09-30.
> Hand-written: the daily sync does not touch this type. When you fix one item, delete it from here in the same PR.

Technical debt and risks that rounds 5 and 6 found and deliberately left unfixed (out of scope, without an owner, or waiting for a decision). They are grouped by priority. None is in progress; each one says where to look and, when it exists, the proposed fix.

Paths are relative to `backend/` in `terracore-back` and to `src/` in `terracore-front`, unless stated otherwise.

## High priority

- **`supply_used` on vaccines is exploitable** (back, `health/serializers.py`, `health/services.py`).
  - A user restricted to facility A who records a vaccine on an animal of A with `supply_used` of a supply from facility B, with no facility, or deleted, gets 201 and that stock is discounted with its `StockMovement`. The `/sync/` push shares the path.
  - Cause: `supply_used` is a `TenantScopedPrimaryKeyRelatedField(Supply.objects.all())` and `discount_vaccine_supply` locks with `Supply.objects.select_for_update().get(pk, tenant)`, which includes deleted rows. The production batch does use `get_consumable_supply` (live and with a permitted facility).
  - Proposal: restrict the `supply_used` queryset to live supplies with `scope_to_permitted_facilities` (reuse or move `get_consumable_supply`), add `deleted_at__isnull=True` to the lock in `discount_vaccine_supply`, and test through REST and `/sync/`.
- **Duplicate charges if the queue accumulates copies** (back, `billing/tasks.py` `charge_single_tenant`, `billing/services.py` `mark_charge_failed`).
  - A rejected or failed charge leaves `next_billing_date` overdue; every extra copy of the task charges the card again (reproduced: 3 copies with a rejected card, 3 calls to `charge_card`).
  - The 12 h expiry in beat reduces the exposure but does not remove it. Daily idempotency of `charge_single_tenant` is missing; it is left for a round of its own with analysis and tests.
- **Production is not moved to the new deploy yet**: stg deploys by image digest since 2026-09-30 (stack at `/opt/terracore/staging`), but production still runs the old compose project `backend` and needs the move described in `DEPLOYMENT.md`, which starts with an empty database by the founder's decision of 2026-10-01; see `operations-2026-09-30.md`.
- **The `promote` job of the shared workflow deadlocks with the single runner**: see `developer-guide-2026-09-30.md`. Fix in `lumina-w/agents` (`shared-promote-dev-to-stg.yml`).
- **An admin cannot reach the card update from some screens** (front). The full-screen states for `past_due` with an expired trial and for `cancelled` or `!active` (overlay z-300, `BlockedScreen` z-400 "Ir a Billing") also cover `/suscripcion`.

## Medium priority

- **No facility-scope signal in the incremental pull** (back `sync/`, front `lib/sync.ts`). A user whose facility access is revoked keeps seeing those rows offline until the daily full pull. Proposals: send the allowed facility ids, a scope version, or tombstones in `build_pull`.
- **A record created offline for a facility that was deleted later** comes back in `rejected` from `/sync/` and the front only offers "Descartar": that record is lost.
- **The per-dose vaccine discount lives in the front** (`useInsumos().adjust`) and the back does not return it when the vaccine is deleted (`return_vaccine_supply` only returns `quantity_used` of `supply_used`). Proposal documented in front #201: discount inside the `transaction.atomic()` of the create (REST and `after_create` of `/sync/`), store the supply and quantity discounted in the record, return them in `delete_vaccine_record` and in the delete through `/sync/`, and return a `dose_decreased` flag so the front stops discounting.
- **`apply_push` applies `supplies` before `vaccine_records`** (each in its own savepoint): if the queued record is rejected, the discount already applied is not reverted.
- **Data retention and export** (back `core/middleware.py:157-181` `TrialExpiredMiddleware`, `billing/services.py` `apply_cancellation`).
  - A cancelled or delinquent tenant cannot request, approve or consume exports although `docs/API.md` and the `apply_cancellation` docstring promise it.
  - No task, command or model deletes or anonymizes a tenant's data; the public texts say 90 days and the backups keep copies longer. Product and legal decision.
- **A non-admin can read payment history and card brand and last 4 digits** (back `billing/views.py`, `PaymentListView` and `PaymentMethodView.get`, `IsAuthenticated` only).
- **A tenant with an expired trial that adds a card** stays read-only until the next `check_expired_trials` run (daily).
- **Expired-trial notice to old users**: the first run of `check_trial_notifications` in an environment with old tenants in `trial` with an expired date sends the notice and the plan recommendation to all their users at once. It does not apply if there are no real users.
- **Tenants damaged by the earlier billing behavior** (license with the card deleted during the trial, wrong `past_due` or `cancelled`) were not repaired; it needs a data fix. It does not apply if there are no real users.
- **Landing contradictions with the business model** (not edited): Enterprise "Reportes a medida y API" and "Base para integración DIAN/NIIF" are listed as future work; support hours and response times; "diagnóstico gratis de 30 min" against the self-serve flow; "Pago mensual" against Terms section 5 ("mensual o anual", while the back only charges 30 days); "IVA no incluido" is not in the business model. A copy decision.

## Low priority

Back:
- `_notificar_stock_critico` (`notifications/`, imported by `runscheduler`) does not filter `deleted_at__isnull=True`: the daily alert includes deleted supplies.
- `_enrich_metadata` (`notifications/views.py`) has `except Exception: pass` without `logger.exception`.
- In `ensure_notification_plan_access` (`notifications/services.py`) the `raise PermissionDenied` is dead code: `IsProfessionalOrEnterprise().has_permission` already raises `ModuleNotAvailableError`.
- `LossRecord.animal/batch/supply` and `PurchaseItem.supply` only validate the tenant. `UserFacilityPermissionSerializer.facility` (`facilities/serializers.py`) accepts a soft-deleted facility.
- `SMTPRecipientsRefused` carries the email in its own message: the `logger.exception` traceback can write it.
- `Notification.Type.CSV_IMPORT_REQUEST` keeps the label "Solicitud de importación"; changing `choices` generates a migration. `csv_import_approved`, `csv_import_rejected` and `welcome` exist in the enum and the back never emits them.
- `fixed_costs` and `variable_costs` stay at 0 in the financial summary (`finance/services.py`).
- `dashboard/services.py` could reuse `Supply.low_stock_q()`; `decrease_supply_stock` has an unused `reason` parameter.
- `docs/API.md`: "Caso 5 - Trial expirado (middleware)" does not match the real response of `TrialExpiredMiddleware` ("Tu acceso es de solo lectura..." with `billing_status`); a non-existent "Trial" plan is still mentioned in Exports and Finance.
- An offline create retried after losing the response arrives as an update with an absolute `quantity` and no `updated_at`, and can still overwrite an intermediate consumption. The conflict for an outdated absolute stock is silent in the front (`conflicts` do not produce a notice in `sync_rejections`).
- Not verified: two simultaneous deletes of the same record in PostgreSQL with threads (depends on the existing `select_for_update`).

Front:
- `BillingTrialBanner` (`components/billing/TrialBanner.tsx`) says "Agrega tu método de pago" even when the tenant already has a card.
- The "Registrar" button of `VacunaForm` is not disabled while saving: a double click can create two records when online.
- `supply_decreased.remaining` in the vaccine create response is not written to Dexie (stale stock until the next sync, up to 60 s). `useInsumos().refetch` does nothing.
- `docs/ARCHITECTURE.md:100` still cites `apiFetch()`.
- Animales has no bulk delete on mobile (earlier behavior).
- First login: the seed and the first `syncAll` run in parallel (two full downloads), pre-existing.

Landing (`terracore-page`):
- `constants.ts:192` says "Cundinamarca (papa y hortalizas)": it is regional expansion, not the list of crops of the product. "hortalizas" in `Impacto.astro` is not a product category either (it would be "otro"). A copy decision.
- `.hero__stat-v` keeps `tabular-nums` from when there were counters (harmless).

Infrastructure and CI:
- `db`, `nginx`, `redis` and `front` have no log rotation.
- Container logs do not persist across deploys.
- Push `commitlint` fails on the squash of front #200 because of `footer-max-line-length`; it is not a required check.
- Another project of the organization shares the VPS, and there is a single CI runner shared by the organization with a queue of up to ~30 minutes per job.
