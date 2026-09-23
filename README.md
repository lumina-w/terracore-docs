# terracore-docs

Documentación oficial de TerraCore (Lúmina W). Fuente de verdad: rama `dev` de `terracore-back`, `terracore-front` y `terracore-page`.

- Un archivo vigente por tipo, nombrado `<tipo>-YYYY-MM-DD.md` (fecha de la última actualización real).
- Se actualiza cada día a las 06:00 (America/Bogota) con `.github/workflows/docs-daily-sync.yml`, que llama al workflow reutilizable `lumina-w/agents/.github/workflows/docs-sync.yml@v4`.
- Config del proyecto: `docs-sync.config.yml`. Estado del último sync: `.docs-sync/state.json`. Último reporte: `.docs-sync/last-report.md`.
- `business-model` es protegido: el job nunca lo edita.
- Los docs de toda la organización (`git-flow`, `secrets-organizacion`, `dev-agent`) viven en `lumina-w/luminaw-docs`.
- Espejo de solo lectura en Google Drive (`terracore/terracore-docs`), actualizado tras cada merge del sync. Drive nunca se edita a mano.
- Qué corre solo y qué hace una persona (sync, dev agent, auto-merge, limpieza, promociones): `git-flow-*.md` en `lumina-w/luminaw-docs`, sección "Automatizaciones".
