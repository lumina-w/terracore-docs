# TerraCore - Checkpoint

> Última actualización: 2026-09-23
> Consolida `.claude/CHECKPOINT.md` de cada repo en `origin/dev`. Si hay diferencia, manda el `.claude/CHECKPOINT.md` del repo.

## terracore-back (`.claude/CHECKPOINT.md`, estado 2026-09-23 12:17 UTC)

- Checkpoint anterior (`fix/align-django-version`, Django 6.0.8) cerrado con el PR #100 (2026-09-17).
- Flujo Claude y CI de ramas alineado con front: PRs #162 y #164, mergeados a `dev` por auto-merge.
- Claude commitea, pushea y abre PR contra `dev` sin pedir permiso. `automerge-dev.yml` arma squash auto-merge en todo PR no-draft a `dev` desde una rama del repo, salvo forks y Dependabot (filtra por `github.event.pull_request.user.login`).
- `stg` y `main` los mergea la usuaria a mano.
- `delete-merged-branches.yml` barre cada 12 h (04:30 y 16:30 UTC). Ambos workflows son idénticos en back y front y se cambian juntos.
- Hallazgo abierto: "Automatically delete head branches" no borró la rama del PR #164; sí la del #162. El barrido cada 12 h es la limpieza confiable.
- Pendiente en back para esa tarea: nada.

## terracore-front (`.claude/CHECKPOINT.md`, estado 2026-09-23 12:17 UTC)

- Flujo alineado con back: PRs #119, #121, #122, #123 mergeados por auto-merge; #118 (auto-merge por etiqueta) cerrado por superado.
- Mismas reglas de auto-merge y barrido que back.
- Hallazgo abierto: el auto-borrado no aplicó en #123 y #124 (tampoco en #164 de back). `CLAUDE.md § Git flow` y `docs/CONTRIBUTING.md` paso 5 ya lo reflejan.
- Pendiente: PRs de Dependabot #112, #113, #114 abiertos, esperan revisión y merge manual.

## terracore-page (`.claude/CHECKPOINT.md`)

- Sin checkpoint todavía ("Corre /checkpoint al final de la sesión").

## Carpeta raíz `terracore/.claude/CHECKPOINT.md` (local, fuera de repos)

- Describe una sesión previa (PRs #107, #108, #109, Django 6.0.8 -> 6.1.1). Está desactualizada: la subida a Django 6.1 se revirtió a 6.0.8 (#113). No es fuente oficial.

## Próximo paso sugerido

- Correr `/checkpoint` en terracore-page.
- Definir qué hace el workflow de docs del back (`docs-sync.yml`) frente a `terracore-docs`.

---
*Sincronizado: 2026-09-23 | back `21a13a6`, front `702d943`, page `057bb0a`*
