# Coordinación de la remediación 2026-09-29 (ronda 5)

- Fuente: hallazgos abiertos de las rondas 1 a 4 (sección 7 del reporte final de la ronda 4) y hallazgos nuevos de la ronda 4 (sección 6). Más la auditoría de la landing (`terracore-page`).
- Punto de partida: `dev` de terracore-back @ `bd20a78`, `dev` de terracore-front @ `dbd6df4`, `dev` de terracore-page @ `9d304a3`. Las rondas 1 a 4 (`COORDINACION-REMEDIACION-2026-09-25.md`, `COORDINACION-REMEDIACION-2026-09-26.md`, `COORDINACION-REMEDIACION-2026-09-27.md`, `COORDINACION-REMEDIACION-2026-09-27-r4.md`) son historial cerrado: no se editan.
- Cada agente actualiza su fila con `/home/user/.tc-tools/coord.py "<tarea>" <columna> "<valor>"` (columnas: agente, rama, worktree, archivos, estado, pr). No editar a mano: el script toma un lock.
- Estados: pendiente, en progreso, PR abierto, checks verdes, mergeado, no aplica, bloqueado (motivo).
- Antes de escribir un archivo, revisar esta tabla y la sección "Propiedad de archivos compartidos".
- Orden: las tareas de back, front y landing corren en paralelo (archivos disjuntos). Al cerrar, suite completa de los tres repos sobre `dev` actualizado y promoción `dev -> stg`. No se toca `main`.

## Tareas

| tarea | agente | rama | worktree | archivos | estado | pr |
|---|---|---|---|---|---|---|
| B1 Alcance de sede en escrituras (back) | B1 Alcance de sede en escrituras (back) | fix/sede-escrituras-back-r5-2026-09 | /home/user/wt/fix__sede-escrituras-back-r5-2026-09 | back: core/fields.py, serializers de animals, inventory, production, health y crops, production/views.py (bulk_import), facilities/serializers.py, tests | en progreso | - |
| B2 Pull de tools y plan en /sync/ (back) | B2 Pull de tools y plan en /sync/ (back) | fix/sync-plan-back-r5-2026-09 | /home/user/wt/fix__sync-plan-back-r5-2026-09 | back: sync/services.py (build_pull), tests | en progreso | - |
| B3 Consistencia de stock (back) | B3 Consistencia de stock (back) | fix/stock-consistencia-back-r5-2026-09 | /home/user/wt/fix__stock-consistencia-back-r5-2026-09 | back: inventory/services.py, inventory/views.py, inventory/models.py, health/services.py, health/views.py, production/services.py, tests | en progreso | - |
| B4 Billing residual y logging (back) | B4 Billing residual y logging (back) | fix/billing-residual-back-r5-2026-09 | /home/user/wt/fix__billing-residual-back-r5-2026-09 | back: billing/views.py, billing/services.py, config/settings/base.py, docs/DEPLOYMENT.md, tests | en progreso | - |
| B5 Integridad de datos y finanzas (back) | B5 Integridad de datos y finanzas (back) | fix/datos-finanzas-back-r5-2026-09 | /home/user/wt/fix__datos-finanzas-back-r5-2026-09 | back: finance/models.py, facilities/models.py, migraciones (única tarea), finance/services.py, finance/views.py, dashboard/services.py, tests | en progreso | - |
| F1 Sesión, guards y errores globales (front) | F1 Sesión, guards y errores globales (front) | fix/sesion-guards-front-r5-2026-09 | /home/user/wt/fix__sesion-guards-front-r5-2026-09 | front: App.tsx, services/auth.ts, components/layout/SidebarNav.tsx, cliente HTTP (fetchWithAuth), tests | en progreso | - |
| F2 Sync y offline (front) | F2 Sync y offline (front) | fix/sync-offline-front-r5-2026-09 | /home/user/wt/fix__sync-offline-front-r5-2026-09 | front: lib/sync.ts, lib/offlineMutation.ts, lib/db.ts, hooks/useInsumos.ts, storeServerStock, tests | en progreso | - |
| F3 Salud Animal (front) | F3 Salud Animal (front) | fix/salud-front-r5-2026-09 | /home/user/wt/fix__salud-front-r5-2026-09 | front: features/salud-animal/salud-animal-page.tsx, hooks/useSaludAnimal.ts, tests | en progreso | - |
| F4 Animales (front) | F4 Animales (front) | fix/animales-front-r5-2026-09 | /home/user/wt/fix__animales-front-r5-2026-09 | front: components/animals/AnimalsSummaryCards.tsx, features/animales/animales-page.tsx, tests | en progreso | - |
| F5 Notificaciones y Finanzas (front) | F5 Notificaciones y Finanzas (front) | fix/notif-finanzas-front-r5-2026-09 | /home/user/wt/fix__notif-finanzas-front-r5-2026-09 | front: features/notifications/NotificationsPage.tsx, components/shared/NotificationBell.tsx, features/finance/SummaryTab.tsx, tests | en progreso | - |
| L1 Alineación de la landing (page) | L1 Alineación de la landing (page) | fix/landing-alineacion-page-r5-2026-09 | /home/user/wt/fix__landing-alineacion-page-r5-2026-09 | page: src/utils/constants.ts, secciones de planes/FAQ/seguridad, SECURITY.md, CLAUDE.md, tests | en progreso | - |

## Propiedad de archivos compartidos

- Back, migraciones: solo **B5** crea migraciones. Ninguna otra tarea del back genera una: si la necesita, la reporta. Ojo: cambiar `choices` de un campo también genera migración.
- Back, `health/services.py` y `health/views.py`: solo **B3**. B1 toca solo los serializers de health.
- Back, `sync/services.py`: solo **B2**.
- Back, `production/views.py`: **B1** solo `bulk_import`. `production/services.py`: solo **B3**.
- Back, `facilities/serializers.py`: **B1**. `facilities/models.py`: **B5**.
- Back, `inventory/views.py`, `inventory/services.py`, `inventory/models.py`: solo **B3**. B1 toca solo los serializers de inventory.
- Back, `finance/models.py`, `finance/services.py`, `finance/views.py`, `dashboard/services.py`: solo **B5**.
- Back, `billing/*` y `config/settings/*`: solo **B4**.
- Back, `docs/API.md`: cada tarea edita solo la sección de su contrato. `docs/DEPLOYMENT.md`: solo **B4**.
- Front, `lib/sync.ts`, `lib/offlineMutation.ts`, `lib/db.ts`, `hooks/useInsumos.ts`: solo **F2**.
- Front, `hooks/useSaludAnimal.ts` y `features/salud-animal/`: solo **F3**.
- Front, `App.tsx`, `services/auth.ts`, `components/layout/SidebarNav.tsx` y el cliente HTTP compartido (`fetchWithAuth`): solo **F1**.
- Front, `features/animales/`, `components/animals/`: solo **F4**. `features/notifications/`, `components/shared/NotificationBell.tsx`, `features/finance/SummaryTab.tsx`: solo **F5**.
- terracore-docs: `business-model-jul-16.md` es protegido (solo lectura). Los `COORDINACION-*` de rondas previas no se tocan.

## Bitácora


- 2026-09-29 17:13 Tabla creada. Las 11 tareas arrancan en paralelo.