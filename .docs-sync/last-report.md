# Reporte de sync - 2026-09-23 (incremental)

## Docs actualizados

| Doc | Cambio |
|---|---|
| `context-2026-09-23.md` | Snapshot de back actualizado a `1e630e4`. Nueva nota en Arquitectura: `/api/v1/schema/`, `/api/v1/docs/` y `/api/v1/redoc/` ahora exigen `is_staff` (#175) |
| `status-2026-09-23.md` | Resumen ejecutivo de back actualizado (190 commits desde 2026-08-04, 540 totales, último `1e630e4` #175). Nueva fila en "Resuelto en este sync" sobre el cierre de las docs de API |
| `roadmap-2026-09-23.md` | Nueva fila en "Completado": docs interactivas de la API cerradas a `is_staff` (back #175) |

`changelog` y `checkpoint` no se tocaron (los genera el workflow). `business-model` no se tocó (protegido).

Repos sin cambios desde el último sync: `terracore-front` (`2fd0aad`), `terracore-page` (`abbfd15`).

## Desincronizaciones corregidas

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| context / status / roadmap | No mencionaban control de acceso sobre `/api/v1/schema/`, `/api/v1/docs/`, `/api/v1/redoc/` | Commit `1e630e4` (#175) cierra esas rutas a `is_staff`; antes eran `AllowAny` por default de drf-spectacular y quedaban públicas en producción (nginx no las restringe) | Documentado en los tres docs con evidencia (`backend/config/settings/base.py`, `backend/tests/test_api_docs_access.py`) |

## Inconsistencias en los repos (solo reportar)

Ninguna nueva detectada en el diff revisado. Las ya conocidas (host de deploy en `docs/DEPLOYMENT.md`/README del back, `PROMOTE_TOKEN` inexistente, etc.) siguen abiertas y no las tocó este commit.

## Dudas para la usuaria

Ninguna nueva. Siguen pendientes las dudas ya registradas en `status-2026-09-23.md` (estado de negocio, `PROMOTE_TOKEN`, checks requeridos en `dev`).

---
*Sincronizado: 2026-09-23 | Commits revisados: terracore-back `1e630e4`*

## Generado por script

- Modo: incremental
- Docs revisados por Claude: context, status, roadmap
- Docs generados por script: changelog-2026-09-23.md, checkpoint-2026-09-23.md
