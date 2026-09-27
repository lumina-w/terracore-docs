# Coordinación de la remediación 2026-09-27 (ronda 4)

- Fuente: sección 6 ("Hallazgos nuevos no corregidos") y sección 5 (decisión pendiente de Salud Animal) del reporte final de la ronda 3.
- Punto de partida: `dev` de terracore-back @ `dcec8f9`, `dev` de terracore-front @ `474253b`. Las rondas 1, 2 y 3 (`COORDINACION-REMEDIACION-2026-09-25.md`, `COORDINACION-REMEDIACION-2026-09-26.md`, `COORDINACION-REMEDIACION-2026-09-27.md`) son historial cerrado: no se editan.
- Cada agente actualiza su fila con `/home/user/.tc-tools/coord.py "<tarea>" <columna> "<valor>"` (columnas: agente, rama, worktree, archivos, estado, pr). No editar a mano: el script toma un lock.
- Estados: pendiente, en progreso, PR abierto, checks verdes, mergeado, no aplica, bloqueado (motivo).
- Antes de escribir un archivo, revisar esta tabla y la sección "Propiedad de archivos compartidos".
- Orden: la Fase 0 se mergea a `dev` antes de que arranque la Fase 1. Al cerrar, suite completa de ambos repos sobre `dev` actualizado.

## Tareas

| tarea | agente | rama | worktree | archivos | estado | pr |
|---|---|---|---|---|---|---|
| F0 Billing ronda 4 (back) | F0 Billing ronda 4 (back) | fix/billing-ronda4-back-2026-09 | /home/user/wt/fix__billing-ronda4-back-2026-09 | back: billing/services.py, billing/tasks.py, accounts/serializers.py, inventory/views.py, docs/API.md (Caso 3, movements reverse, secciones de billing), docs/DEPLOYMENT.md (Troubleshooting: doble cobro), tests (test_billing.py, test_billing_reactivation.py, test_insufficient_stock_contract.py) | mergeado | https://github.com/lumina-w/terracore-back/pull/215 |
| Insumos repetidos (back) |  | fix/insumos-repetidos-back-r4-2026-09 |  | back: production/views.py (create), production/services.py, sync/services.py, tests | pendiente |  |
| Version REST (back) |  | fix/version-rest-back-r4-2026-09 |  | back: core/mixins.py, ViewSets de los 10 modelos (solo camino de update), tests | pendiente |  |
| Sync R4 (front) |  | fix/sync-front-r4-2026-09 |  | front: lib/sync.ts, test/sync.test.ts | pendiente |  |
| Producción R4 orden (front) |  | fix/produccion-orden-front-r4-2026-09 |  | front: features/produccion/produccion-page.tsx, tests | pendiente |  |
| Salud Animal export (front) |  | fix/salud-export-front-r4-2026-09 |  | front: features/salud-animal/, tests | pendiente |  |

## Propiedad de archivos compartidos

- Back, `sync/services.py`: dueño **Insumos repetidos (back)**. Version REST no lo edita; si su diseño lo exige, lo reporta en vez de editarlo.
- Back, `production/views.py`: la acción `create` es de **Insumos repetidos (back)**. Version REST solo puede tocar la declaración del ViewSet o el camino de update.
- Back, `docs/API.md`: F0 edita Caso 3 y billing; Insumos repetidos, el rechazo del push de `/sync/` y la creación de lotes; Version REST, la semántica de `version` y conflictos de `/sync/`. Cada uno solo su sección.
- Front, `lib/sync.ts`, `lib/outbox.ts`, `lib/db.ts`: dueño **Sync R4 (front)**. Nadie más los edita.
- Front, flujo de exportación (`components/ExportRequestModal.tsx`, `services/exportRequest.ts`): nadie lo edita. Ya declaran el módulo `salud`; Salud Animal export lo reutiliza tal cual.
- Front, `hooks/useInsumos.ts`, `components/layout/`, `App.tsx`, `lib/offlineMutation.ts`, `lib/apiError.ts`: nadie los edita. Si hace falta, se reporta.

## Bitácora


- 2026-09-27 00:31 Tabla creada. Fase 0 arranca.
- 2026-09-27 00:46 F0 Billing ronda 4 (back): PR #215 abierto (0525e64), auto-merge armado. Esperando CI.
- 2026-09-27 00:56 F0 mergeada (back #215, merged_at 2026-09-27T00:56:09Z verificado por API, squash). Arranca Fase 1 (5 tareas en paralelo).