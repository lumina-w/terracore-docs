# Coordinación de la remediación 2026-09-29 (ronda 6)

- Fuente: residuales de la ronda 5 (reportes de agentes B1 a B5, F1 a F5 y L1), reporte de la ronda 4 y decisiones de la ronda 6 (`r6-decisiones.md`).
- Punto de partida: `dev` de terracore-back, terracore-front y terracore-page con la ronda 5 completa (back #219 a #223, front #192 a #196, page #122). Si algún PR de la ronda 5 no está mergeado, su tarea dependiente no arranca. Las rondas 1 a 5 son historial cerrado: no se editan.
- Cada agente actualiza su fila con `/home/user/.tc-tools/coord6.py "<tarea>" <columna> "<valor>"` (columnas: agente, rama, worktree, archivos, estado, pr). No editar a mano: el script toma un lock.
- Estados: pendiente, en progreso, PR abierto, checks verdes, mergeado, no aplica, bloqueado (motivo).
- Antes de escribir un archivo, revisar esta tabla y la sección "Propiedad de archivos compartidos".
- Orden: Fase 0 (B0, B1) bloqueante, en verde y mergeada antes de la Fase 1. Fase 1 (B2, B3, B4) en paralelo. Fase 2 (F1, F2, F3) en paralelo. L1 (landing) en paralelo. Al cerrar: suite completa de los tres repos sobre `dev` actualizado y promoción `dev -> stg`. No se toca `main`.

## Tareas

| tarea | agente | rama | worktree | archivos | estado | pr |
|---|---|---|---|---|---|---|
| B0 Colas de Celery y logs de contenedores (back) | | fix/celery-colas-back-r6-2026 | | back: config/celery.py, backend/docker-compose.yml, docker-compose.prod.yml, docker-compose.stg.yml, claves CELERY_* de config/settings/base.py (sin CELERY_BEAT_SCHEDULE), tests nuevos, docs/DEPLOYMENT.md, CLAUDE.md (solo si una afirmación se vuelve falsa) | pendiente | |
| B1 Trial de 14 días sin tarjeta y limpieza de billing (back) | | fix/trial-tenant-back-r6-2026 | | back: accounts/*, billing/*, core/validators.py, CELERY_BEAT_SCHEDULE de config/settings/base.py, core/management/commands/check_trial_notifications.py (solo para el envoltorio), migración solo si es imprescindible, tests, docs/API.md (Billing y cancelación), docs/DEPLOYMENT.md (solo la consulta de tenants sin trial_ends_at) | pendiente | |
| B2 Sede en finanzas (back) | | fix/sede-finanzas-back-r6-2026 | | back: finance/serializers.py, core/fields.py, facilities/services.py, tests, docs/API.md (Sedes y Finance); health/serializers.py solo lectura | pendiente | |
| B3 Sync residuales (back) | | fix/sync-residuales-back-r6-2026 | | back: sync/services.py, tests, docs/API.md (solo Sync) | pendiente | |
| B4 Permisos y validaciones residuales (back) | | fix/permisos-residuales-back-r6-2026 | | back: production/views.py, animals/views.py, inventory/views.py, notifications/*, tests, docs/API.md (Production, Animals, Inventory, Sedes) | pendiente | |
| F1 Salud Animal offline (front) | | fix/salud-offline-front-r6-2026 | | front: features/salud-animal/, hooks/useSaludAnimal.ts, hooks/useInsumos.ts, tests | pendiente | |
| F2 Guards y textos (front) | | fix/guards-textos-front-r6-2026 | | front: App.tsx, services/auth.ts, components/layout/, login-page.tsx, components/**/ActivateLicenseModal.tsx, docs/API_INTEGRATION.md, CLAUDE.md (sección Two guards), tests | pendiente | |
| F3 Notificaciones, Dexie y alineación con B4 (front) | | fix/notif-dexie-front-r6-2026 | | front: features/notifications/, lib/db.ts, features/produccion/, features/animales/, tests | pendiente | |
| L1 Limpieza de la landing (page) | | fix/landing-limpieza-page-r6-2026 | | page: src/components/organisms/Hero.astro, src/components/organisms/Impacto.astro, pnpm-workspace.yaml, .env.example, tests | pendiente | |

## Propiedad de archivos compartidos

- Back, migraciones: solo **B1**, y solo si es imprescindible. Cambiar `choices` de un campo también genera migración.
- Back, `config/celery.py`, `docker-compose*.yml` y las claves `CELERY_*` de `config/settings/base.py`: solo **B0**, salvo `CELERY_BEAT_SCHEDULE`, que es de **B1**.
- Back, `accounts/*`, `billing/*`, `core/validators.py`: solo **B1**.
- Back, `sync/services.py`: solo **B3**.
- Back, `production/views.py`, `animals/views.py`, `inventory/views.py`, `notifications/*`: solo **B4**.
- Back, `finance/serializers.py`, `core/fields.py`, `facilities/services.py`: solo **B2**. `health/serializers.py`: solo lectura (B2 propone, no edita).
- Back, `docs/API.md`: cada tarea edita solo la sección de su contrato. `docs/DEPLOYMENT.md`: **B0** (colas, logs) y **B1** (solo la consulta de tenants sin `trial_ends_at`).
- Front, `features/salud-animal/`, `hooks/useSaludAnimal.ts`, `hooks/useInsumos.ts`: solo **F1**.
- Front, `App.tsx`, `services/auth.ts`, `components/layout/`, `login-page.tsx`: solo **F2**.
- Front, `features/notifications/`, `lib/db.ts`, `features/produccion/`, `features/animales/`: solo **F3**.
- terracore-docs: `business-model-jul-16.md` es protegido (solo lectura). Los `COORDINACION-*` de rondas previas no se tocan.

## Decisiones ya tomadas (ronda 6, ver `r6-decisiones.md`)

- Día 14 sin tarjeta: el tenant queda `active=True`, en `trial` con la prueba vencida, en solo lectura por `TrialExpiredMiddleware`. Sin bloqueo total ni cambio de estado. (B1)
- Cola de Celery: una sola cola `celery`, explícita; worker con `-Q celery`. `-Q celery,default` solo si la auditoría del VPS muestra mensajes en `default`. (B0)
- Fuera de la ronda 6 (ronda aparte): exportación al cierre de cuenta, comando de purga a los 90 días, cambios de copy comercial (Enterprise, soporte, pago anual, IVA).

## Bitácora

