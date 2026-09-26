# Coordinación de la remediación 2026-09-27 (ronda 3)

- Fuente: sección 4 ("Hallazgos nuevos no corregidos") del reporte final de la ronda 2.
- Punto de partida: `dev` de terracore-back @ `a51ef5e`, `dev` de terracore-front @ `1171c65`. Las rondas 1 y 2 (`COORDINACION-REMEDIACION-2026-09-25.md`, `COORDINACION-REMEDIACION-2026-09-26.md`) son historial cerrado: no se editan.
- Cada agente actualiza su fila con `/home/user/.tc-tools/coord.py "<tarea>" <columna> "<valor>"` (columnas: agente, rama, worktree, archivos, estado, pr). No editar a mano: el script toma un lock.
- Estados: pendiente, en progreso, PR abierto, checks verdes, mergeado, no aplica, bloqueado (motivo).
- Antes de escribir un archivo, revisar esta tabla y la sección "Propiedad de archivos compartidos".
- Orden: la Fase 0 se mergea a `dev` antes de que arranque la Fase 1.

## Tareas

| tarea | agente | rama | worktree | archivos | estado | pr |
|---|---|---|---|---|---|---|
| F0 Billing riesgos (back) | F0 Billing riesgos (back) | fix/billing-riesgos-ronda3-back-2026-09 | /home/user/wt/fix__billing-riesgos-ronda3-back-2026-09 | back: billing/services.py, billing/tasks.py, billing/views.py, core/middleware.py, inventory/services.py, tests (test_billing, test_billing_reactivation, test_tenant_token_claims, test_insufficient_stock_contract), docs/API.md. Sin migración. | mergeado | https://github.com/lumina-w/terracore-back/pull/213 |
| Cultivos R3 export admin (front) |  | fix/cultivos-export-front-r3-2026-09 | /home/user/wt/fix__cultivos-export-front-r3-2026-09 | front: features/cultivos/cultivos-page.tsx, tests | pendiente |  |
| Sync R3 conflicto (front) |  | fix/sync-conflicto-front-r3-2026-09 | /home/user/wt/fix__sync-conflicto-front-r3-2026-09 | front: lib/sync.ts, lib/outbox.ts (si hace falta), tests | pendiente |  |
| Inventario R3 (front) |  | fix/inventario-front-r3-2026-09 | /home/user/wt/fix__inventario-front-r3-2026-09 | front: features/insumos/, features/herramientas/, tests | pendiente |  |
| Producción R3 (front) |  | fix/produccion-front-r3-2026-09 | /home/user/wt/fix__produccion-front-r3-2026-09 | front: features/produccion/, hooks/useProduccion.ts, tests | pendiente |  |
| Producción R3 (back) |  | fix/produccion-back-r3-2026-09 | /home/user/wt/fix__produccion-back-r3-2026-09 | back: production/ (solo si el import CSV no acepta facility) | pendiente (solo si hace falta) |  |
| Animales R3 (front) |  | fix/animales-front-r3-2026-09 | /home/user/wt/fix__animales-front-r3-2026-09 | front: features/animales/animales-page.tsx, features/animales/types.ts, tests | pendiente |  |

## Propiedad de archivos compartidos

- `lib/sync.ts`, `lib/outbox.ts`, `lib/db.ts`: dueño **Sync R3 conflicto (front)**. Nadie más los edita.
- Flujo de exportación (`components/ExportRequestModal.tsx`, `services/exportRequest.ts`): nadie lo edita en esta ronda. Cultivos R3 lo reutiliza tal cual (patrón de Animales R2, #178).
- `resolveFacilityIdCSV` (`features/animales/animalesService.ts`): Inventario R3 y Producción R3 pueden importarlo sin editarlo, para tener el mismo comportamiento que Animales (nombre sin distinguir mayúsculas, `null` si no coincide). Animales R3 no lo modifica. No se crean helpers compartidos nuevos en `components/` ni `lib/`.
- `components/layout/`, `App.tsx`, `lib/offlineMutation.ts`, `lib/apiError.ts`: nadie los edita. Si hace falta, se reporta.
- Backend: la Fase 0 es la única tarea de back salvo Producción R3 (back), que solo toca `production/` y solo si el import CSV no acepta `facility`.

## Decisiones pendientes (no se implementan en esta ronda)

- Salud Animal no tiene exportación CSV, a diferencia de los demás módulos. Es una asimetría, no un bug. A decidir con Valentina.

## Bitácora

- 2026-09-26 21:52 Tabla creada. Fase 0 arranca.

- 2026-09-26 22:09 F0 Billing riesgos (back): PR #213 abierto (756c374). Punto 1: guard sobre Payment PENDING (sin estado nuevo ni migración), plazo 3 días y luego ERROR + past_due. Punto 2: política (a) pago tardío anula la cancelación aplicada; la cancelación no se borra, su fecha efectiva pasa al final del período pagado ((b) no implementable: no hay integración de reembolso/anulación Wompi). Punto 5: sin excepción staff (ningún staff sin tenant obtiene JWT utilizable). Esperando CI.
- 2026-09-26 22:18 F0 mergeada (back #213, merged_at 2026-09-26T22:18:12Z verificado por API). Arranca Fase 1.