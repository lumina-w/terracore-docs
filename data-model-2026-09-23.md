# TerraCore - Data Model

> Última actualización: 2026-09-23
> Fuente: `backend/*/models.py` en `origin/dev` de terracore-back (`fd5a8a5`). Los modelos de Django son la fuente de verdad del schema; este doc es la vista liviana.
> Reemplaza a `data-model-jul-24.md` y `data-model-ago-04.md`.

## Convenciones

- Multitenant estricto: FK a `Tenant` en todo modelo operativo, filtrado por `request.tenant`.
- PK UUID (excepción: `ReferralCode`).
- `SyncFieldsMixin` (`core/mixins.py`): `updated_at`, `deleted_at`, `version`, soft-delete. Lo usan 10 modelos: Animal, Crop, Facility, LossRecord, Supplier, Purchase, VaccineRecord, Supply, Tool, ProductionBatch.
- Sync offline (`sync/views.py`) cubre solo 5: animals, supplies, tools, production_batches, vaccine_records.
- Alcance por sede: FK opcional `facility` en los modelos operativos + `UserFacilityPermission`.

## Entidades

| App | Entidad | Propósito | Relaciones y reglas clave |
|---|---|---|---|
| core | `Tenant` | Empresa cliente | `plan` (semilla/profesional/enterprise, default semilla), `operation_type` (ganadera/agricola/mixta, default mixta), `billing_status` (trial/active/past_due/cancelled), `trial_ends_at`, `next_billing_date`, `referral_code`, `cancellation_requested_at`, `cancellation_effective_at` |
| core | `ReferralCode` | Código de referido | Independiente, PK autoincremental (no UUID); `Tenant.referral_code` (texto) lo referencia |
| core | `Company` | Datos legales (razón social, NIT) | FK a Tenant; único `(nit, tenant)` |
| accounts | `User` | Persona con login | FK a Tenant; `role` admin/operator/readonly; `trial_*`, `subscription_status`, `must_change_password`. **Sin campo `plan`** (eliminado, migración `0020_remove_user_plan`) |
| accounts | `PasswordResetToken`, `EmailConfirmationToken` | Tokens de reset y confirmación | FK a User |
| facilities | `Facility` | Sede física | `type` farm/room/pen/other; único `(tenant, name)`; tope por plan 1 / 5 / sin tope |
| facilities | `UserFacilityPermission` | Acceso de un usuario a una sede | único `(user, facility)`; campo `role` reservado sin uso |
| animals | `Animal` | Ganado individual | único `(tenant, code)`; FK opcional `facility`; `location` texto libre convive; índice `(tenant, -created_at)` |
| crops | `Crop` | Cultivo | `type` platano/cacao/maiz/cafe/otro; `status` activo/cosechado/perdido/otro; `area_hectares`, `planting_date`; FK opcional `facility`; único `(tenant, code)`; índice `(tenant, -created_at)` |
| inventory | `Supply` | Insumo con stock | FK a Tenant |
| inventory | `StockMovement` | Entrada/salida de insumo | FK a Supply; índices `(tenant, -created_at)`, `(supply, -created_at)` |
| inventory | `Tool` | Equipo | FK a Tenant |
| production | `ProductionBatch` | Lote de producción | 11 `product_type`; FK opcional `facility`; FK opcional `crop` (SET_NULL); único `(tenant, batch_code)`; índice `(tenant, -date)` |
| health | `VaccineRecord` | Registro de vacunación (subsistema activo) | índices `(tenant, -applied_at)`, `(tenant, expires_at)` |
| health | `Vacuna`, `RegistroVacunacion`, `DosisVacunacion` | Subsistema viejo | Modelos y ViewSets presentes, **sin ruta en `api_router.py`**; eliminación pendiente (TODO #55) |
| finance | `FinancialStatement` | P&L por período (snapshot) | único `(tenant, period_start, period_end, period_type)`; `plan_level` |
| finance | `LoteCost` | Costo y margen por lote | 1:1 con ProductionBatch; `labor_cost`, `health_cost` en 0 |
| finance | `LossRecord` | Pérdidas (Enterprise) | FK a Tenant, opcional Animal/ProductionBatch/Supply |
| finance | `Supplier` | Proveedor | único `(tenant, name)` |
| finance | `Purchase`, `PurchaseItem` | Compra y líneas | FK a Supplier |
| billing | `LicenseCode` | Código de activación de plan | `code` único, `plan`, `used_by` |
| billing | `PaymentMethod` | Token Wompi | 1:1 con Tenant; `last_four`, `card_brand` |
| billing | `Payment` | Cobro | `wompi_reference` único; `status`; `period_start`/`period_end` |
| exports | `ExportRequest` | Solicitud de exportación CSV con aprobación | `module`, `row_count`, `status`, `approved_at` |
| notifications | `Notification` | Notificación automática (~32 tipos) | FK a Tenant y User |

## Almacenamiento fuera del backend

La landing (`terracore-page`) guarda sus leads en una base propia, sin relación con el multitenant del back.

| Almacén | Tabla | Campos | Reglas |
|---|---|---|---|
| Supabase (Postgres) | `public.terracore_leads` | `id` (uuid, default `gen_random_uuid()`), `created_at` (timestamptz), `nombre`, `email`, `whatsapp`, `empresa`, `region`, `tamano_operacion`, `tipo_consulta` (todos `text not null`), `fuente`, `user_agent`, `ip` (opcionales) | RLS activo y sin políticas: solo escribe y lee el servidor con la llave `service_role`. Índice `terracore_leads_created_at_idx` por `created_at desc` |

DDL en `terracore-page/supabase/schema.sql`, aplicado a mano una vez. Escribe `api/lead.ts` (Vercel Function) por la API REST de Supabase. Sin `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` el endpoint responde 500 y no guarda nada; si Supabase rechaza el insert responde 502. El aviso por Resend es best-effort y no se persiste.

## Observaciones

- Datos de trial/suscripción viven en dos niveles: `Tenant` (`billing_status`, `trial_ends_at`) y `User` (`trial_*`, `subscription_status`). El plan ya se consolidó en `Tenant`; el resto no.
- `FinancialStatement` y `LoteCost` no usan soft-delete (snapshots regenerables).
- Cancelación programada: `POST/DELETE /api/v1/billing/cancel/` con `IsAdminRole` (admin del tenant); la tarea diaria `apply_scheduled_cancellations` aplica el corte sin borrar datos.

---
*Sincronizado: 2026-09-23 | Commits revisados: back `fd5a8a5`, page `abbfd15`*
