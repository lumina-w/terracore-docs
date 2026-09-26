# Coordinación de la remediación 2026-09-26 (ronda 2)

- Fuente: `terracore-auditoria-endpoints-2026-09-25.md` (back @ `d2056df`, front @ `2fc9c65`) más los hallazgos nuevos del reporte final de la ronda 1.
- Punto de partida: `dev` de terracore-back @ `c71b810`, `dev` de terracore-front @ `7d9ce9b`. La ronda 1 (`COORDINACION-REMEDIACION-2026-09-25.md`) es historial cerrado: no se edita.
- Cada agente actualiza su fila con `/home/user/.tc-tools/coord.py "<tarea>" <columna> "<valor>"` (columnas: agente, rama, worktree, archivos, estado, pr). No editar a mano: el script toma un lock.
- Estados: pendiente, en progreso, PR abierto, checks verdes, mergeado, no aplica, bloqueado (motivo).
- Antes de escribir un archivo, revisar esta tabla y la sección "Propiedad de archivos compartidos".
- Orden: la Fase 0 se mergea a `dev` antes de que arranque la Fase 1.

## Tareas

| tarea | agente | rama | worktree | archivos | estado | pr |
|---|---|---|---|---|---|---|
| F0 Seguridad post-ronda1 (back) | F0 Seguridad post-ronda1 | fix/seguridad-post-ronda1-back-2026-09 | /home/user/wt/fix__seguridad-post-ronda1-back-2026-09 | back: core/middleware.py, accounts/views.py (logout), config/settings/base.py (throttle auth_logout), billing/services.py + billing/views.py, sync/services.py, tests nuevos, docs/API.md (secciones logout/billing/sync), CLAUDE.md (lista AllowAny) | mergeado | https://github.com/lumina-w/terracore-back/pull/209 |
| F0 Seguridad post-ronda1 (front) | F0 Seguridad post-ronda1 | fix/seguridad-post-ronda1-back-2026-09 | /home/user/wt/fix__seguridad-post-ronda1-back-2026-09-front | front: src/hooks/useInsumos.ts (adjust offline manda quantity_base + adjustment_id), src/lib/outbox.ts (conserva quantity_base al fusionar), src/lib/sync.ts (rebase tras push en vuelo), tests | mergeado | https://github.com/lumina-w/terracore-front/pull/171 |
| Animales R2 (front) | Animales R2 (front) | fix/animales-front-r2-2026-09 | /home/user/wt/fix__animales-front-r2-2026-09 | front: features/animales/, hooks/useAnimales.ts | en progreso |  |
| Cultivos R2 (front) | cultivos-r2-front | fix/cultivos-front-r2-2026-09 | /home/user/wt/fix__cultivos-front-r2-2026-09 | front: features/cultivos/, hooks/useCultivos.ts | en progreso |  |
| Cultivos R2 (back) | cultivos-r2-back | fix/cultivos-back-r2-2026-09 | /home/user/wt/fix__cultivos-back-r2-2026-09 | back: crops/ (solo si la búsqueda por note no existe) | en progreso |  |
| Producción R2 (front) | Producción R2 (front) | fix/produccion-front-r2-2026-09 | /home/user/wt/fix__produccion-front-r2-2026-09 | front: features/produccion/, hooks/useProduccion.ts | en progreso |  |
| Inventario R2 (front) | Inventario R2 | fix/inventario-front-r2-2026-09 | /home/user/wt/fix__inventario-front-r2-2026-09 | front: features/insumos/, features/herramientas/, components/Insumos/, components/supplies/, MovimientosTable.tsx, hooks/useInsumos.ts, hooks/useHerramientas.ts | en progreso |  |
| Inventario R2 (back) | Inventario R2 | fix/inventario-back-r2-2026-09 | /home/user/wt/fix__inventario-back-r2-2026-09 | back: inventory/ (solo si se decide validar autoría y ventana de movimientos) | en progreso |  |
| Salud Animal R2 (front) | Salud Animal R2 (front) | fix/salud-animal-front-r2-2026-09 | /home/user/wt/fix__salud-animal-front-r2-2026-09 | front: features/salud-animal/, hooks/useSaludAnimal.ts | en progreso |  |
| Billing R2 (front) | Billing R2 (front) | fix/billing-front-r2-2026-09 | /home/user/wt/fix__billing-front-r2-2026-09 | front: features/billing/, components/billing/, hooks/useBilling.ts | en progreso |  |
| Notificaciones R2 (front) | Notificaciones R2 (front) | fix/notificaciones-front-r2-2026-09 | /home/user/wt/fix__notificaciones-front-r2-2026-09 | front: components/Notificacion*, components/NotificationDetailModal.tsx, features/notifications/, hooks/useNotifications.ts | en progreso |  |
| Exports R2 (back) | exports-r2-back | fix/exports-back-r2-2026-09 | /home/user/wt/fix__exports-back-r2-2026-09 | back: exports/ | PR abierto | https://github.com/lumina-w/terracore-back/pull/210 |

## Propiedad de archivos compartidos

- Flujo de exportación del front (`components/ExportRequestModal.tsx`, y el servicio/hook de exports que use): dueño **Animales R2 (front)**. Inventario R2 y Producción R2 lo reutilizan sin editarlo; si necesitan un cambio ahí, lo reportan y esperan a que Animales R2 esté mergeado.
- Mostrar/asignar sede en tablas y CSV (Animales, Producción, Inventario): cada tarea lo resuelve dentro de su propia carpeta de feature. No se crean componentes ni helpers compartidos nuevos en `components/` o `lib/` para esto.
- `components/layout/`, `App.tsx`, `lib/offlineMutation.ts`, `lib/sync.ts`, `lib/db.ts`, `lib/apiError.ts`: nadie los edita en la Fase 1. Si hace falta, se reporta.
- Backend: Exports R2 solo `exports/`; Inventario R2 (back) solo `inventory/`; Cultivos R2 (back) solo `crops/`. `core/permissions.py` no se edita: si hace falta un permiso nuevo, se define en la app.

## Bitácora

- 2026-09-26 03:58 Tabla creada. Fase 0 arranca.
- 2026-09-26 04:21 F0 mergeada (back #209, front #171). Arranca Fase 1. useInsumos.ts ya trae el cambio de F0 (adjust offline con quantity_base): Inventario R2 parte de ahí.