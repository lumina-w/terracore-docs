# Reporte de sync - 2026-09-23

Rango revisado (de `previous_sha` a `sha`, rama `dev`):

| Repo | Desde | Hasta | Commits |
|---|---|---|---|
| terracore-back | `21a13a6` | `fd5a8a5` | 6 |
| terracore-front | `702d943` | `2fd0aad` | 5 |
| terracore-page | `057bb0a` | `abbfd15` | 5 |

Sin bumps de Dependabot en el rango.

## Resumen

| Estado | Docs |
|---|---|
| Actualizados | `changelog`, `checkpoint`, `status`, `context`, `roadmap`, `data-model`, `rollback-main` |
| Sin cambios | `product`, `design` |
| Renombrados | ninguno |
| Borrados | ninguno |
| Creados | ninguno |
| Protegidos, no tocados | `business-model-jul-16.md` |

Todos los docs gestionados ya tenían fecha `2026-09-23` (el sync anterior corrió hoy mismo), así que ningún `git mv` era necesario: la fecha del nombre ya coincide con la de la última actualización real. Existe exactamente un archivo por tipo gestionado y no falta ninguno.

`product` y `design` quedaron intactos a propósito: ningún archivo de su alcance cambió en el rango. El diff no toca `backend/`, `terracore-front/src/`, `colors_and_type.css`, `components-spec.md`, `molecules-spec.md`, `organisms-spec.md`, `tailwind.config.mjs` ni `src/styles/globals.css`.

En `changelog` las filas nuevas se agregaron arriba de la tabla de la sección `## 2026-09-23` ya existente, sin tocar las anteriores, en vez de abrir una segunda sección con la misma fecha.

## Desincronizaciones corregidas

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| context | Landing desplegada en Netlify (`netlify.toml`) | Vercel, preset Astro, `dist/` estático sin adapter, `api/` como Vercel Functions, headers y CSP en `vercel.json` | Actualizado ambiente, tabla de repos y stack |
| context | `terracore-docs` "pendiente de crear en GitHub" | El repo existe y corre `docs-daily-sync.yml` (cron `0 11 * * *` UTC, 06:00 COT) | Actualizado |
| context | Validate PR base: "no" en page | `validate-pr-base.yml` presente y byte-idéntico al de back y front | Actualizado |
| context | Auto-merge en page "con label `automerge`" | `automerge-dev.yml` sin label, byte-idéntico en los tres. `automerge-labeled.yml` y `dependabot-auto-merge.yml` eliminados | Actualizado |
| context | `docs-sync.yml` del back sincroniza a Drive cada 12 h | Eliminado junto con `.github/scripts/docs_sync.py` (#170) | Actualizado, issue cerrado |
| context | Issue abierto: `@vercel/analytics` con deploy en Netlify | El deploy es Vercel; no hay conflicto | Retirado de known issues |
| context | Issue abierto: `docs/DEPLOYMENT.md` del front describe Netlify y `netlify.toml` sin uso | Doc reescrito (Docker/GHCR/Trivy/dispatch/VPS) y `netlify.toml` eliminado (#131) | Retirado de known issues |
| context | No mencionaba la captura de leads de la landing | `api/lead.ts` + Supabase `terracore_leads` + Resend | Agregado al stack y a la tabla de módulos |
| checkpoint | Estado del 2026-09-23 12:17 UTC: PRs #162/#164 y #119-#124, page sin checkpoint | Los tres `.claude/CHECKPOINT.md` son del 2026-09-23 13:30 UTC, idénticos salvo la primera línea; page ya tiene checkpoint | Reescrito para reflejar el contenido actual de los repos |
| status | `docs/DEPLOYMENT.md` del front y `netlify.toml` como pendientes del front | Ambos resueltos | Movidos a "Resuelto en este sync" |
| status | Pendiente "alinear auto-merge en page" | Resuelto | Movido a resuelto |
| status | Pendiente "`.claude/CHECKPOINT.md` de page sin checkpoint" y "workflow del dev agent solo en una rama" | Page tiene checkpoint y `claude.yml` llama a `lumina-w/agents@v4` en `dev` | Retirados |
| status | Pendiente "drift de `CLAUDE.md` de page: `NODE_VERSION = 22` en `netlify.toml`" | `netlify.toml` no existe; `CLAUDE.md` lee la versión de `engines`. La cita a `src/utils/analytics.test.ts` sigue siendo falsa | Parcialmente resuelto, se conserva solo la parte abierta |
| status | Conteos: back 183, front 113, page 61 commits desde 2026-08-04 | 189, 118 y 66 | Actualizado |
| status | Tabla "`dev` adelante de `main`", tags y listas de ramas remotas vivas | No re-verificable: los clones de este sync traen solo `refs/heads/dev` | Marcado "No verificado", conservado como último dato conocido con su fecha |
| roadmap | "Now": docs oficiales, docs de deploy del front, auto-merge de page | Los tres hechos | Movidos a "Completado" y reemplazados por los pendientes reales |
| data-model | Solo cubría los modelos de Django del back | La landing persiste leads en Supabase (`supabase/schema.sql`) | Agregada sección "Almacenamiento fuera del backend" |
| rollback-main | Paso 1: el PR `revert/* -> dev` "se mergea solo" por `automerge-dev.yml` | El workflow ahora arma el merge con `PROMOTE_TOKEN`, secret que según los tres checkpoints no existe: el job falla y el PR queda abierto | Agregado aviso de bloqueo y nota en el paso 1 |
| rollback-main | "con base `main` solo acepta head `stg`" | `validate-pr-base.yml` acepta además una rama cuyo árbol sea idéntico a `stg` (`git diff --quiet`), para resolver conflictos de promoción | Precisado |

## Inconsistencias dentro de los repos fuente (solo reportadas)

| # | Repo | Inconsistencia |
|---|---|---|
| 1 | los tres | `.claude/CHECKPOINT.md` dice que el flujo compartido cubre **seis** repos de producto; `CLAUDE.md § Shared git flow` de los tres dice **ocho** (los seis más `luminaw-page` y `blog-w`). La extensión a ocho entró después (back #169, front #130, page #85), así que el checkpoint quedó atrás. |
| 2 | terracore-page | `SECURITY.md` describe el alcance del formulario como Vercel + Supabase y no menciona Resend, que `api/lead.ts` sí usa para notificar y que `privacidad.astro` sí declara como tercero. |
| 3 | terracore-page | `CLAUDE.md` (sección de tests) cita `src/utils/analytics.test.ts` como ejemplo de test con `jsdom`; ese archivo no existe. En `src/utils/` solo hay `constants.test.ts` y `lead-api.test.ts`. |
| 4 | terracore-page | Retención de datos contradictoria, sigue abierta: `src/utils/constants.ts:243` (FAQ) y `src/components/organisms/SecuritySection.astro:45` dicen entrega y borrado en 48 horas; `src/pages/privacidad.astro:102`, `src/pages/terminos.astro:67` y `SecuritySection.astro:19` dicen descarga durante 90 días. Los dos plazos conviven en el mismo componente. |
| 5 | terracore-back | `docs/DEPLOYMENT.md` (líneas 10, 22, 64) y `README.md:420` usan la IP `2.24.66.223` y el usuario `root`; los workflows de deploy usan `deploy@77.37.49.224`. Abierto desde el sync anterior. |
| 6 | terracore-back | Siguen versionados `tmp/pr-check.txt` y `backend/logs/audit.log`. |
| 7 | los tres | El auto-merge y la promoción dependen del secret `PROMOTE_TOKEN`, que según los tres checkpoints no existe en ningún repo. Mientras siga así, ningún PR entra solo a `dev` ni se promueve a `stg`. No verificable desde los repos: es lo que declaran los checkpoints. |
| 8 | terracore-page | `pnpm-workspace.yaml` mantiene un override de `@opentelemetry/core` por un CVE en la cadena `unstorage` -> `@netlify/blobs`, dependencia opcional que arrastra Astro. Nada del repo la usa (documentado en su `CLAUDE.md`). |

### Contra el doc protegido `business-model`

- `business-model-jul-16.md` describe en el plan Profesional "Roles: Admin, Operario, Readonly (**asignables por sede**)". En el código, `UserFacilityPermission.role` existe pero no se usa: el permiso por sede es acceso, no rol por sede. El propio documento ya registra esa decisión del 2026-07-26 como pendiente de reflejar. No se editó (doc protegido); queda anotado en `status` y aquí.
- Los dos hallazgos de la auditoría del 2026-07-26 que el documento dejó registrados **sí están corregidos** en el código, re-verificado hoy: `terracore-page/src/utils/constants.ts:97` dice "hasta 5 sedes, hasta 10 personas" y `terracore-front/src/lib/planRecommendation.ts` usa 5 sedes / 10 usuarios, con tests que lo fijan. Precios, planes y límites del documento no contradicen al código.

## Dudas que requieren a la usuaria

1. **`PROMOTE_TOKEN`.** ¿Se va a crear el secret, o se prefiere volver al merge con `GITHUB_TOKEN`? Hoy el flujo automático de los tres repos está detenido y es el bloqueo de mayor impacto.
2. **Checks requeridos.** Faltan en branch protection: `PR base must follow dev -> stg -> main` en page, y `PR title (Conventional Commits)` en los tres. Requiere permiso de admin.
3. **Variables de `/api/lead`.** ¿Ya se aplicó `supabase/schema.sql` en Supabase y se cargaron `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` en Vercel (Production y Preview)? Sin ellas el formulario de la landing responde 500 y no guarda ningún lead. No es verificable desde el repo.
4. **Retención de datos.** ¿Cuál es el plazo correcto, 48 horas o 90 días? Hay un stash local sin mergear ("wip: legal copy data retention", 2026-07-26) que parece ser justo este trabajo. Es una inconsistencia legal publicada.
5. **Estado comercial.** Sigue sin confirmar: clientes pagando y meta vigente. La meta "primer cliente antes del 30 de agosto de 2026" venció y `business-model` mantiene el roadmap de monetización por fases sin actualizar.
6. **Alcance del sync.** Los clones llegan con una sola rama (`refs/heads/dev`), así que este sync no puede reportar distancia `dev` vs `main`, tags ni ramas remotas vivas, datos que `status` sí traía. ¿Se quiere que el workflow clone todas las ramas, o que `status` deje de cubrir eso?
7. **`business-model`.** ¿Se abre la revisión completa que el propio documento pide (redacción de "Readonly asignables por sede" y fechas del roadmap de monetización)? Al ser protegido, este job nunca lo edita.

---
*Sincronizado: 2026-09-23 | Commits revisados: back `fd5a8a5`, front `2fd0aad`, page `abbfd15`*
