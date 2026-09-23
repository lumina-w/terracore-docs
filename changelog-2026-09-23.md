# TerraCore - Changelog

> Última actualización: 2026-09-23
> Fuente: `git log origin/dev` de cada repo. El job diario agrega arriba una entrada por día con cambios.
> Esta primera versión cubre desde 2026-08-04 (último doc previo) hasta hoy. Fecha = fecha del commit en `dev`.

## 2026-09-23

| Repo | PR | Cambio |
|---|---|---|
| terracore-back | #175 | fix(security): require staff for the api schema and docs |
| back / front / page | #173, #174 / #134 / #89 | ci: los workflows de Claude, auto-merge, promoción y limpieza pasan a llamadores delgados de `lumina-w/agents@v4` |
| back / front / page | #172 / #133 / #88 | fix: `promote-dev-to-stg.yml` espera los checks con el `GITHUB_TOKEN` del workflow; un PAT de alcance fino no puede leer checks |
| page | #87 | feat: el formulario `#demo` deja de usar Netlify Forms y envía los leads a `/api/lead` (Vercel Function) que los guarda en Supabase y avisa por Resend |
| front | #131 | chore: elimina `netlify.toml`, sin uso desde que el deploy es imagen Docker |
| back / front / page | #169 / #130 / #85 | docs: el bloque `shared-git-flow` de `CLAUDE.md` se extiende a `luminaw-page` y `blog-w` (ocho repos) |
| back / front / page | #167 / #126 / #82 | ci: unifica el flujo git y CI en los repos de producto; siete archivos compartidos byte-idénticos (`automerge-dev.yml`, `commit-lint.yml`, `pr-title.yml`, `validate-pr-base.yml`, `delete-merged-branches.yml`, `promote-dev-to-stg.yml`, `.commitlintrc.json`), scope obligatorio y sin hooks locales en page |
| back | #170 | ci: elimina `docs-sync.yml` y `.github/scripts/docs_sync.py` (sync a Drive), reemplazados por `terracore-docs` |
| back | #166 | test: cubre la asignación de plan del tenant en todos los caminos reales |
| back | #165 | docs: checkpoint con el estado de Claude y del CI de ramas |
| back | #164 | ci: excluye PRs de Dependabot del auto-merge a `dev` |
| front | #122 | ci: excluye PRs de Dependabot del auto-merge a `dev` |
| front | #121 | ci: agrega `delete-merged-branches.yml` (copiado de back) |
| front | #123, #124, #125 | docs: checkpoint; el barrido cada 12 h es la limpieza de ramas confiable |

## 2026-09-22

| Repo | PR | Cambio |
|---|---|---|
| back | #163 | refactor: elimina `User.plan`; `Tenant.plan` es la única fuente de plan |
| back / front | #162 / #119 | ci/docs: flujo autorizado de Claude; `automerge-dev.yml` (auto-merge a `dev` sin label) |
| front | #120 | fix: rol Colaborador bloqueado solo en Semilla, igual que el back |

## 2026-09-21

| Repo | PR | Cambio |
|---|---|---|
| back | #161 | fix: todo el gating de plan pasa a `Tenant.plan` |
| back | - | fix: forward ref en `LicenseCode.generate` |
| back / front / page | #153 / #115 / #70 | ci: promoción programada diaria `dev -> stg` (10:00 UTC) |
| back / page | #156 / #74 | ci: limpieza de ramas mergeadas y auto-merge por label `automerge` (en back luego reemplazado por #162) |
| back / front / page | #154, #155 / #116, #117 / #72, #75, #78 | ci: allowlist del agente Claude y llamada al workflow compartido `lumina-w/agents` del dev agent |
| front | #107, #109 | fix: validate-pr-base acepta ramas de contenido idéntico; quita pin de environment en cd-production |
| page | #77 | docs: SECURITY.md cambia Supabase por Netlify Forms |
| back / front / page | #152 / #111 / - | deploy: promoción `stg -> main` |

## 2026-09-14 a 2026-09-20

| Repo | PR | Cambio |
|---|---|---|
| back | - | infra: ambiente de staging aislado (`stg.terracoreapp.co`) |
| back | #91 | deploy: el front dispara el deploy vía `repository_dispatch`; luego runner self-hosted `terracore-vps` |
| back | #73, #74, #75, #146 | deploy: ruta configurable, llave SSH, compose v2, `--env-file .env.stg` |
| back | - | deploy: imagen del front fijada por digest |
| back | - | security: Django y DRF por CVEs (`81f0447`) |
| back | #93, #94, #127 | fix: errores de register normalizados; Google OAuth sin 500 con JSON inválido; errores anidados DRF 3.18 |
| back | #112, #113, #108 | ci/deps: bandit y CodeQL informativos; pins de Django 6.0 restaurados; DRF 3.18 |
| back | #101 | ci: `docs-sync.yml` (sync a Google Drive cada 12 h) |
| back | #145 | docs: permisos del `gh-runner` en el VPS |
| back | - | ci: lint bloqueante, docker build y gitleaks en CI; split cd-staging / cd-production; validate-pr-base; commitlint |
| front | #44, #45, #61, #62 | deploy: imagen Docker propia en GHCR, tag único por sha, aviso al back por digest |
| front | #47 | feat: exportación CSV restringida a Profesional/Enterprise |
| front | #46, #65, #66, #67 | fix: SyncProvider, botón OAuth, `react-is` para recharts, errores por campo en registro |
| front | #58, #59, #74, #78, #79 | ci: validate-pr-base, split cd-staging / cd-production, npm audit + CodeQL, commitlint, CODEOWNERS; Trivy |
| page | #52 | ci: `dev` como rama de integración |
| page | #53, #59 | security/deps: Astro y transitivas (23 CVEs); pin de TypeScript 6 y prettier-plugin-astro 0.14 |
| page | #50 | feat: Vercel Web Analytics; luego Speed Insights |
| page | - | chore: merges directos a `dev` el 2026-09-17 sin PR |

## 2026-08-04

| Repo | PR | Cambio |
|---|---|---|
| back | #65 | feat: alcance por sede en todos los listados + sync de plan |
| back | #66 | security: cryptography 50 |
| front | #42, #43 | feat: alineación de gating por plan; Cultivos con tipo de operación (incluye el trabajo de Finanzas, Sedes y cancelación de suscripción del 2026-07-24/26) |
| page | #29 | fix: Profesional 5 sedes / 10 usuarios |
| page | #33, #35 | deps: bumps seguros y pin de transitivas vulnerables |

Entre 2026-08-05 y 2026-09-13 no hubo cambios funcionales en `dev` más allá de bumps de Dependabot. Bumps de Dependabot no listados individualmente.

---
*Sincronizado: 2026-09-23 | Commits revisados: back `fd5a8a5`, front `2fd0aad`, page `abbfd15`*
