# TerraCore - Checkpoint

> Última actualización: 2026-09-23
> Consolida `.claude/CHECKPOINT.md` de cada repo en `origin/dev`. Si hay diferencia, manda el `.claude/CHECKPOINT.md` del repo.

## Estado común a los tres repos (2026-09-23 13:30 UTC)

Los tres `.claude/CHECKPOINT.md` son idénticos salvo la primera línea (el cambio en curso de cada repo).

| Repo | Cambio en curso según su checkpoint |
|---|---|
| terracore-back | PR #167 |
| terracore-front | PR #126 |
| terracore-page | PR de `chore/unify-git-ci-flow` |

### Flujo git y CI unificado

- Unificado en los seis repos de producto: `terracore-back`, `terracore-front`, `terracore-page`, `okroot-back`, `okroot-front`, `okroot-page`.
- La regla completa vive en `CLAUDE.md` § Shared git flow, en un bloque idéntico entre los marcadores `shared-git-flow:start` / `shared-git-flow:end`.
- Archivos byte-idénticos: `automerge-dev.yml`, `commit-lint.yml`, `pr-title.yml`, `validate-pr-base.yml`, `delete-merged-branches.yml`, `promote-dev-to-stg.yml` y `.commitlintrc.json`.
- `.commitlintrc.json`: tipos y scopes cerrados, scope obligatorio, 72 caracteres de encabezado; `seo` y `a11y` incluidos como scopes.
- Sin hooks locales: `lefthook.yml` y `commitlint.config.js` salieron de `terracore-page`.
- Dependabot excluido del auto-merge y con prefijos `chore(deps)` y `chore(ci)`.

Verificado en este sync: los siete archivos compartidos son byte-idénticos en `terracore-back`, `terracore-front` y `terracore-page`. Los repos `okroot-*` no son fuente de este proyecto, no se pudieron verificar.

### Bloqueo abierto

El secret `PROMOTE_TOKEN` no existe en ningún repo. `automerge-dev.yml` y `promote-dev-to-stg.yml` lo necesitan: hasta que exista, el job `enable` falla con un error explícito y los PR de esta unificación quedan abiertos sin auto-merge. Cuando exista, hay que re-correr el job `enable` de cada PR.

No verificado desde los repos: la existencia o ausencia real del secret. Es lo que declara el `.claude/CHECKPOINT.md` de cada repo.

### Pendiente de la usuaria (Settings de cada repo, Claude no tiene permiso de admin)

Agregar como checks requeridos en `dev`:

| Check | Estado según el checkpoint |
|---|---|
| `PR base must follow dev -> stg -> main` | Solo en terracore-back y terracore-front |
| `PR title (Conventional Commits)` | En ningún repo |

## Diferencia detectada con `CLAUDE.md`

El checkpoint de los tres repos habla de **seis** repos de producto. El bloque `shared-git-flow` de `CLAUDE.md` de los tres dice que la sección es idéntica en **ocho** repos de Lúmina W (los seis más `luminaw-page` y `blog-w`), extensión que entró después (back #169, front #130, page #85). El checkpoint quedó atrás; manda `CLAUDE.md` para el número de repos y el checkpoint para el resto del estado.

## Próximo paso sugerido

- Crear el secret `PROMOTE_TOKEN` y re-correr el job `enable` de los PR abiertos.
- Agregar los dos checks requeridos en Settings de cada repo.

---
*Sincronizado: 2026-09-23 | Commits revisados: back `fd5a8a5`, front `2fd0aad`, page `abbfd15`*
