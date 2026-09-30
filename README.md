# terracore-docs

Documentación oficial de TerraCore (Lúmina W). Fuente de verdad: rama `dev` de `terracore-back`, `terracore-front` y `terracore-page`.

- Un archivo vigente por tipo, nombrado `<tipo>-YYYY-MM-DD.md` (fecha de la última actualización real).
- Se actualiza cada día a las 06:00 (America/Bogota) con `.github/workflows/docs-daily-sync.yml`, que llama al workflow reutilizable `lumina-w/agents/.github/workflows/docs-sync.yml@v4`.
- Config del proyecto: `docs-sync.config.yml`. Estado del último sync: `.docs-sync/state.json`. Último reporte: `.docs-sync/last-report.md`.
- `business-model` es protegido: el job nunca lo edita.
- Los docs de toda la organización (`git-flow`, `secrets-organizacion`, `dev-agent`) viven en `lumina-w/luminaw-docs`.
- Espejo de solo lectura en Google Drive (`terracore/terracore-docs`), actualizado tras cada merge del sync. Drive nunca se edita a mano.
- Qué corre solo y qué hace una persona (sync, dev agent, auto-merge, limpieza, promociones): `git-flow-*.md` en `lumina-w/luminaw-docs`, sección "Automatizaciones".

## Guías escritas a mano

Estos documentos no están en la lista `managed` de `docs-sync.config.yml`: el sync no los actualiza, se mantienen en PR. Si cambian el código o la operación, actualízalos en el mismo cambio.

- `guia-desarrollo-*.md`: flujo de ramas y promociones, trampas del CI, cómo probar y convenciones de dominio de las rondas 5 y 6.
- `operaciones-*.md`: estado del deploy a stg y producción, Celery, logs, backups, qué verificar en el VPS y qué decidir antes del primer cliente.
- `hallazgos-abiertos-*.md`: deuda técnica y riesgos abiertos por prioridad.
- `COORDINACION-REMEDIACION-*.md`: historial de las rondas de remediación (cerradas, no se editan).

## Cómo funciona el sync

| Caso | Qué pasa | Costo |
|---|---|---|
| Sin commits nuevos en los repos fuente | No corre nada | Cero |
| Solo actualizaciones de dependencias | Changelog y estado por script, sin Claude | Cero tokens |
| Commits de código (diario, 06:00 COT) | Script arma `changelog` (desde `git log`) y `checkpoint` (desde `.claude/CHECKPOINT.md` de cada repo). Claude (`sonnet`, máx. 40 turnos) recibe el diff preparado y actualiza solo los docs afectados por los archivos que cambiaron | Bajo |
| Auditoría completa (domingos, primer sync de un repo o `force=true`) | Claude (`opus`, máx. 150 turnos) revisa todos los docs gestionados | Alto, una vez por semana |

Relación archivo cambiado → doc: modelos o migraciones → `data-model`; CSS, specs o `DESIGN.md` → `design`; dependencias, settings, workflows, `CLAUDE.md` → `context`; páginas, features, URLs, planes → `product`; deploy y CD → `rollback-main`; cualquier cambio de código → `status`; `feat`/`fix`/`refactor` → `roadmap`.
