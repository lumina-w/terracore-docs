# Reporte de sync - 2026-09-23

Rango revisado (de `previous_sha` a `sha`, rama `dev`):

| Repo | Desde | Hasta | Commits |
|---|---|---|---|
| terracore-back | `fd5a8a5` | `fd5a8a5` | 0 |
| terracore-front | `2fd0aad` | `2fd0aad` | 0 |
| terracore-page | `abbfd15` | `abbfd15` | 0 |

**El rango está vacío en los tres repos.** El manifiesto trae `previous_sha` igual a `sha`, y los clones están exactamente en ese commit (`git rev-parse HEAD` lo confirma en los tres). Es una segunda corrida del sync en el mismo día: la primera quedó en el commit `17d7649` "docs(docs): daily sync 2026-09-23". No hubo commits nuevos que documentar.

Con el rango vacío, este sync no agregó contenido nuevo: se dedicó a re-verificar contra los repos lo que ya estaba escrito y a corregir lo que no cuadraba.

## Resumen

| Estado | Docs |
|---|---|
| Actualizados | `status`, `product`, `design`, `context` |
| Sin cambios | `changelog`, `checkpoint`, `roadmap`, `data-model`, `rollback-main` |
| Renombrados | ninguno |
| Borrados | ninguno |
| Creados | ninguno |
| Protegidos, no tocados | `business-model-jul-16.md` |

Existe exactamente un archivo por tipo gestionado y no falta ninguno de los nueve. Los nueve ya tenían fecha `2026-09-23` en el nombre, y los cuatro que cambiaron hoy siguen correspondiendo a esa fecha, así que ningún `git mv` era necesario. Ningún doc referencia a otro doc gestionado por nombre de archivo (solo hay menciones históricas del tipo "Reemplaza a `status-jul-25.md`"), de modo que no hubo referencias cruzadas que actualizar.

`changelog` no se tocó a propósito: el rango es vacío, ya existe una sección `## 2026-09-23` de la corrida anterior, y la regla prohíbe reescribir entradas previas. Abrir una segunda sección con la misma fecha y sin filas habría sido ruido.

## Desincronizaciones corregidas

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status | Los tags "no se pudieron verificar en este sync: **No verificado**", y daba `v0.1.0-backend-stable` como dato heredado del sync anterior | Los tags sí vienen en los clones. `terracore-back` tiene un único tag, `v0.1.0-backend-stable`, en `6759825` (2026-05-03), ancestro de `dev`. `terracore-front` y `terracore-page` no tienen ninguno | Separado de lo realmente no verificable y marcado como verificado hoy |
| product | Encabezado: módulos, gating y límites verificados contra back `21a13a6`, front `702d943`, page `057bb0a` | Shas viejos. Los diffs `21a13a6..fd5a8a5`, `702d943..2fd0aad` y `057bb0a..abbfd15` no tocan ningún archivo de alcance de `product` | Re-verificado contra el sha actual y actualizada la referencia a `fd5a8a5` / `2fd0aad` / `abbfd15` |
| product | Pie: `*Última actualización: 2026-09-23*`, sin el formato obligatorio | - | Pie corregido al formato `Sincronizado / Commits revisados` |
| design | Pie: `*Última actualización: 2026-09-23 \| front 702d943, page 057bb0a*`, formato incorrecto y shas viejos | Los diffs del rango anterior no tocan `colors_and_type.css`, `tailwind.config.mjs`, `src/styles/globals.css` ni los `*-spec.md` | Pie corregido al formato obligatorio y restampado a `2fd0aad` / `abbfd15` |
| context | Evidencia del stack: `Dockerfile.prod` y `docker-compose.prod.yml` en la raíz | Los archivos viven en `backend/Dockerfile.prod` y `backend/docker-compose.prod.yml`; en la raíz no existen | Rutas corregidas para que la evidencia sea navegable |

Antes de restampar `product` y `design` a los shas de hoy volví a verificar su contenido contra los archivos actuales, no solo contra el diff: límites de plan (`FACILITY_LIMITS = {"semilla": 1, "profesional": 5}` en `facilities/views.py:16`; topes de 5 y 10 usuarios en `accounts/views.py:254` y `:270`), pestañas de finanzas (`src/features/finance/tabs.ts`: 2 tabs para Semilla, 5 para Profesional, 6 para Enterprise) y los tokens de diseño (verde `#1B4332`, ámbar `#D97706`, neutros, `--color-ring`, fuentes Inter / Poppins / JetBrains Mono en `colors_and_type.css`). Todo coincide.

## Re-verificado sin cambios

Lo siguiente se comprobó contra los repos y quedó igual, así que los docs no se tocaron:

- `checkpoint`: los tres `.claude/CHECKPOINT.md` son idénticos salvo la primera línea (back PR #167, front PR #126, page `chore/unify-git-ci-flow`). El doc los refleja literalmente.
- Conteos de `status`: 539 / 372 / 195 commits totales en `dev` y 189 / 118 / 66 desde 2026-08-04. Exactos.
- Versiones del stack en `context`: Django 6.0.8, DRF 3.18.1, simplejwt 5.5.1, drf-spectacular 0.30.0, Celery 5.6.3, Python 3.14-slim, PostgreSQL 16, Redis 7, React ^19.3, TypeScript ~6.0.2, Vite ^8.3, Tailwind ^4.2.4, Dexie ^4.4.6, Astro ^7.1.6, Tailwind ^3.4.19, pnpm 11.10.0, Node 22. Exactas.
- Horarios de Celery beat (01:00, 02:00, 03:00) en `config/settings/base.py:202-212`.
- Todos los pendientes abiertos de `status` siguen abiertos: subsistema viejo de vacunación presente en `health/`, `tmp/pr-check.txt` y `backend/logs/audit.log` todavía versionados, host del deploy contradictorio, 48 h vs 90 días en la landing, `analytics.test.ts` inexistente.

## Inconsistencias dentro de los repos fuente (solo reportadas)

| Repo | Inconsistencia | Evidencia |
|---|---|---|
| terracore-back | El host del deploy se contradice **dentro del propio repo**: `CLAUDE.md:5` dice `77.37.49.224` y coincide con los workflows (`cd-production.yml:107` y `cd-staging.yml:106`, `username: deploy`), pero `docs/DEPLOYMENT.md:10,22,64` y `README.md:420` dicen `2.24.66.223` con `root@`. Riesgo alto en una emergencia | `cd-production.yml`, `docs/DEPLOYMENT.md`, `README.md`, `CLAUDE.md` |
| terracore-back | Archivos residuales versionados: `tmp/pr-check.txt` y `backend/logs/audit.log` siguen en el índice | `git ls-files` |
| terracore-back | Modelos y ViewSets `Vacuna` / `RegistroVacunacion` / `DosisVacunacion` siguen en `health/` sin ruta en `api_router.py` (TODO #55) | `health/models.py`, `health/views.py` |
| terracore-page | Retención de datos contradictoria: `src/utils/constants.ts:243` y `SecuritySection.astro:45` prometen entrega y borrado en 48 horas; `privacidad.astro:102`, `terminos.astro:67` y `SecuritySection.astro:19` dicen descarga durante 90 días. El mismo componente se contradice consigo mismo | archivos citados |
| terracore-page | `CLAUDE.md:98` cita `src/utils/analytics.test.ts`, que no existe: en `src/utils/` solo hay `constants.test.ts` y `lead-api.test.ts` | `CLAUDE.md`, `src/utils/` |
| terracore-page | `SECURITY.md` declara como terceros solo Vercel y Supabase; `api/lead.ts:119` llama a `api.resend.com` y `privacidad.astro:327` sí declara Resend. El alcance de seguridad quedó incompleto | `SECURITY.md`, `api/lead.ts`, `privacidad.astro` |
| los tres | Los `.claude/CHECKPOINT.md` hablan de **seis** repos de producto; el bloque `shared-git-flow` de los tres `CLAUDE.md` dice que la sección es idéntica en **ocho** (los seis más `luminaw-page` y `blog-w`). El checkpoint quedó atrás | `.claude/CHECKPOINT.md`, `CLAUDE.md` |

### Contradicción con doc protegido

`business-model-jul-16.md` describe en el plan Profesional "Roles: Admin, Operario, Readonly (**asignables por sede**)". En el código, `UserFacilityPermission.role` existe pero no se usa: el permiso por sede es acceso, no rol por sede. El propio documento ya registra esa decisión del 2026-07-26 como pendiente de reflejar. No se editó por ser protegido; queda anotado en `status` y aquí.

## Dudas que requieren a la usuaria

1. **El manifiesto llegó con `previous_sha` igual a `sha` en los tres repos.** Eso deja el sync sin rango que documentar. Si la intención era re-sincronizar el mismo día, todo bien y este reporte lo cubre. Si esperabas ver commits nuevos, hay que revisar cómo el job calcula `previous_sha`, porque tal como llegó ningún commit podía entrar al `changelog`.
2. **Estado de negocio**: clientes pagando y meta comercial vigente siguen sin confirmar. La meta "primer cliente antes del 30 de agosto de 2026" que arrastran los docs anteriores ya venció y no hay nada en los repos que la reemplace.
3. **`PROMOTE_TOKEN`**: los tres checkpoints dicen que el secret no existe y que por eso el auto-merge y la promoción fallan. Desde los repos no se puede verificar si un secret existe. ¿Sigue faltando, o ya lo creaste y el checkpoint quedó atrás?
4. **Ramas y distancia con `main`**: los clones traen solo `refs/heads/dev`, así que la distancia `dev` vs `main`, el último commit de `main` y las ramas remotas vivas no son verificables. Si los quieres en `status`, el job tendría que clonar también `main`.
5. **PRs de Dependabot #112, #113, #114 del front**: el checkpoint del repo ya no los menciona y este sync no tiene acceso a la API de GitHub. Siguen como **No verificado**.
6. **Stash local "wip: legal copy data retention" (2026-07-26)** en la landing: es estado de tu máquina, no del repo. Dado que la contradicción de 48 h vs 90 días sigue abierta, vale la pena decidir si ese stash es justo el arreglo pendiente.
7. **Retención de datos en la landing**: para cerrar el punto 6 hace falta una decisión tuya sobre cuál es el valor correcto (48 horas o 90 días) antes de tocar el copy legal.
