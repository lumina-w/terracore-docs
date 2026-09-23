# Reporte de sync - 2026-09-23

## Rango revisado

| Repo | `previous_sha` | `sha` | HEAD del clon | Commits nuevos |
|---|---|---|---|---|
| terracore-back | `fd5a8a5` | `fd5a8a5` | `fd5a8a5` | 0 |
| terracore-front | `2fd0aad` | `2fd0aad` | `2fd0aad` | 0 |
| terracore-page | `abbfd15` | `abbfd15` | `abbfd15` | 0 |

**No hay commits nuevos en ningún repo.** En los tres, `previous_sha`, `sha` y el HEAD del clon son el mismo commit. El sync de hoy ya había corrido (commit `17d7649`, "docs(docs): daily sync 2026-09-23") y dejó `previous_sha` igualado a `sha` en `.docs-sync/manifest.json`, cambio que sigue sin commitear en el árbol de trabajo. Esta corrida es, por lo tanto, una segunda pasada sobre el mismo snapshot.

Como el rango está vacío, no se agregó ninguna sección nueva a `changelog`: la sección `## 2026-09-23` existente ya cubre todo lo que hay entre el snapshot anterior y hoy, y no se reescribió. Por la misma razón, esta corrida no fue un volcado de commits sino una verificación de lo que los docs ya afirman contra el código en esos mismos sha. Esa verificación encontró un error real, descrito abajo.

## Resumen

| Estado | Docs |
|---|---|
| Actualizados | `context`, `status` |
| Sin cambios | `changelog`, `checkpoint`, `roadmap`, `data-model`, `product`, `design`, `rollback-main` |
| Renombrados | ninguno |
| Borrados | ninguno |
| Creados | ninguno |
| Protegidos, no tocados | `business-model-jul-16.md` |

Existe exactamente un archivo por cada uno de los nueve tipos gestionados y no falta ninguno. Los nueve ya se llamaban `<tipo>-2026-09-23.md`, así que ningún `git mv` fue necesario: `context` y `status` cambiaron de contenido hoy y su nombre ya lleva la fecha de hoy. No hubo tipos duplicados que fusionar ni referencias cruzadas que reapuntar.

## Desincronizaciones corregidas

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| context | `automerge-dev.yml`, `delete-merged-branches.yml`, `claude.yml` **y `claude-code-review.yml`** son llamadores delgados de `lumina-w/agents/.github/workflows/*@v4` | `claude-code-review.yml` no referencia `lumina-w/agents` en ningún repo: los tres invocan directo `anthropics/claude-code-action@v1`. Solo los otros tres workflows son llamadores delgados | Corregida la lista y agregado el detalle de `claude-code-review.yml` |
| context | (no lo decía) | Los tres `claude-code-review.yml` difieren entre sí (md5 `ece9662c`, `f17fd73e`, `08c6cdc3`) y tratan distinto a Dependabot | Agregado a Known issues, prioridad Media |
| status | (no lo decía) | Lo mismo | Agregado a Hallazgos abiertos, marcado como detectado en este sync |

Ese error venía del sync anterior: `claude-code-review.yml` se listó junto a los workflows que sí pasaron a `@v4` en los PR #174 / #134 / #89, pero ese PR no lo tocó.

## Inconsistencias encontradas dentro de los repos fuente (solo reportadas)

| # | Inconsistencia | Evidencia |
|---|---|---|
| 1 | `claude-code-review.yml` trata los PR de Dependabot de tres formas distintas: back los salta (`if: github.event.pull_request.user.type != 'Bot'`, línea 18), front los admite (`allowed_bots: "dependabot[bot]"`, línea 33), page no hace ninguna de las dos y el check queda rojo en cada bump | `.github/workflows/claude-code-review.yml` de los tres repos |
| 2 | Host de deploy contradictorio en el back: `docs/DEPLOYMENT.md:10,22,64` y `README.md:420` dicen `2.24.66.223` (y `ssh root@`), mientras `cd-staging.yml:106` y `cd-production.yml:107` despliegan a `77.37.49.224` con usuario `deploy` | terracore-back |
| 3 | Retención de datos contradictoria en la landing: 48 horas en `src/utils/constants.ts:243` y `SecuritySection.astro:45`; 90 días en `privacidad.astro:102`, `terminos.astro:67` y `SecuritySection.astro:19`. El mismo componente afirma las dos cosas | terracore-page |
| 4 | `CLAUDE.md:98` de la landing cita `src/utils/analytics.test.ts`, que no existe (en `src/utils/` solo hay `constants.test.ts` y `lead-api.test.ts`) | terracore-page |
| 5 | `SECURITY.md:25-29` de la landing solo declara Vercel y Supabase como terceros, pero `api/lead.ts` envía datos a Resend y `privacidad.astro:327` lo declara como tercero | terracore-page |
| 6 | Los tres `.claude/CHECKPOINT.md` dicen seis repos de producto; el bloque `shared-git-flow` de los tres `CLAUDE.md` dice ocho (los seis más `luminaw-page` y `blog-w`) | los tres repos |
| 7 | Archivos residuales versionados en el back: `tmp/pr-check.txt` y `backend/logs/audit.log` siguen en el índice de git | terracore-back |
| 8 | `business-model` (protegido) dice en la línea 90 "Roles: Admin, Operario, Readonly (asignables por sede)", pero `UserFacilityPermission.role` es un campo reservado sin uso y la decisión del 2026-07-26 fue acceso por sede, no rol por sede. El propio doc marca la redacción como desactualizada en sus líneas 189-193 | terracore-back `facilities/models.py`, doc protegido |

La #8 es la contradicción entre código y doc protegido que exige la regla 5: queda reportada aquí y en `status`, y `business-model-jul-16.md` no se tocó.

## Verificaciones hechas contra el código (todas dieron conforme)

- Conteos de `status`: 539 / 372 / 195 commits totales en `dev` y 189 / 118 / 66 desde 2026-08-04. Exactos.
- Los siete archivos compartidos (`automerge-dev.yml`, `commit-lint.yml`, `pr-title.yml`, `validate-pr-base.yml`, `delete-merged-branches.yml`, `promote-dev-to-stg.yml`, `.commitlintrc.json`) son byte-idénticos en los tres repos, confirmado por md5.
- `checkpoint`: los tres `.claude/CHECKPOINT.md` son idénticos salvo la primera línea, y los tres "cambio en curso" del doc (PR #167, #126, `chore/unify-git-ci-flow`) coinciden literalmente con los archivos. El doc refleja el repo, como exige la regla 7.
- `claude.yml` pasa `docs_repo: terracore-docs` en los tres (línea 30).
- `data-model`: los 10 modelos con `SyncFieldsMixin` y los 5 recursos de `sync/views.py` coinciden uno a uno con el doc.
- `design`: ningún archivo de su alcance cambió entre el snapshot anterior y hoy (`git diff --name-only` vacío en front y page), y los tokens citados existen (`--tc-green-700: #1B4332`, `--color-text-muted: #5f655e` en `globals.css` frente a `muted: '#7A8079'` en `tailwind.config.mjs`). Correctamente sin cambios.
- `product`: Cultivos tiene plantilla e importación (`triggerDownload('plantilla_cultivos.csv', ...)`, `importCrops`) y ninguna exportación de datos. Todas las rutas citadas existen.
- `rollback-main`: host, usuario `deploy` y `version(1)` de Dexie en `src/lib/db.ts:97` confirmados.

## Nota de formato pendiente

`product-2026-09-23.md` y `design-2026-09-23.md` no llevan el pie con el formato de la regla 10: `product` cierra con `*Última actualización: 2026-09-23*` (sin sha) y `design` con `*Última actualización: 2026-09-23 | front 702d943, page 057bb0a*` (sha del snapshot anterior). No se corrigieron porque su contenido no cambió y tocarlos solo por el pie sería ruido; queda anotado para el próximo sync que sí los modifique.

## Dudas que requieren a la usuaria

1. **`claude-code-review.yml`**: ¿se quedó fuera de la unificación a propósito, o debería pasar también a `lumina-w/agents@v4`? Si es lo segundo, hay que decidir cuál de los tres tratos a Dependabot es el correcto. Hoy en `terracore-page` cada bump de Dependabot deja el check de review en rojo.
2. **`PROMOTE_TOKEN`**: sigue sin existir según los tres checkpoints. Hasta que se cree, ningún PR entra solo a `dev` ni se promueve a `stg`. Su existencia real no es verificable desde los repos clonados.
3. **Retención de datos en la landing**: ¿48 horas o 90 días? Es la única inconsistencia con efecto legal y toca texto ya publicado.
4. **Host del VPS en la documentación del back**: confirmar que `77.37.49.224` es el correcto para poder corregir `docs/DEPLOYMENT.md` y el README.
5. **Estado de negocio**: clientes pagando y meta comercial. La meta "primer cliente antes del 30 de agosto de 2026" ya venció y ningún repo la puede confirmar.
6. **Stash local "wip: legal copy data retention"** (2026-07-26) en la landing: es estado local de la máquina de la usuaria, no verificable desde los clones. ¿Se recupera o se descarta?
7. **`business-model`** (protegido): la línea 90 sigue sugiriendo rol por sede. Al ser doc protegido no se edita; ¿se corrige a mano o se deja como está?

## No verificado en este sync

- Distancia `dev` vs `main`, último commit de `main`, tags y ramas remotas vivas: los clones traen solo `refs/heads/dev`.
- Existencia real del secret `PROMOTE_TOKEN` y de los checks requeridos en Settings: no hay acceso a la API de GitHub.
- `okroot-back`, `okroot-front`, `okroot-page`, `luminaw-page` y `blog-w`: no son fuente de este proyecto, así que la afirmación "byte-idéntico en los seis (u ocho) repos" solo se pudo comprobar en los tres de TerraCore.
- `git-flow-2026-09-23.md` en `lumina-w/luminaw-docs`, citado por `context`: repo fuera del alcance del sync.

---
*Sincronizado: 2026-09-23 | Commits revisados: back `fd5a8a5`, front `2fd0aad`, page `abbfd15`*
