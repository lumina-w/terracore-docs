# TerraCore - Changelog

> Última actualización: 2026-11-29
> Generado por el sync desde `git log` de la rama de cada repo fuente.

## 2026-11-29

| Repo | PR | Cambio |
|---|---|---|
| terracore-back | #295 | feat(api): bring app features, security hardening and tests to dev |
| terracore-back | - | feat(core): gate paid plans, add tool maintenance history and cost split |
| terracore-back | - | feat(api): add health hours_worked, finance ledger updates and serializer fixes |
| terracore-back | - | feat(api): refine account event visibility |
| terracore-back | - | fix(api): resolve latent backend lint errors |
| terracore-back | - | fix(api): restore health stock handling |
| terracore-back | - | fix(api): align app improvements behavior |
| terracore-back | - | fix(api): reconcile app improvements migrations |
| terracore-back | - | feat(auth): record authorized login locations |
| terracore-back | - | feat(api): complete local backend updates |
| terracore-back | - | docs(docs): update the backend roadmap |
| terracore-back | - | feat(api): filter the animals table server side |
| terracore-back | - | fix(api): free soft-deleted codes, require trial end dates and gate finance tiers |
| terracore-back | - | feat(api): give production batches a branch, an origin and stock exits |
| terracore-back | - | feat(api): close crop cycles and record typed health events by place |
| terracore-back | - | feat(api): add sales, expenses, payments and personnel to semilla finance |
| terracore-back | #283 | fix(core): close the medium priority findings of the code review |
| terracore-back | - | feat(api): give crops a category, a name and a location |
| terracore-back | - | style(api): drop the imports the unread author copy left unused |
| terracore-back | - | fix(api): leave the author's copy of a notification unread until opened |
| terracore-back | - | feat(api): add notes and a next dose time to vaccine records |
| terracore-back | - | feat(api): notify admins when their verification is reviewed |
| terracore-back | - | feat(api): add an optional identity and nit verification reviewed by staff |
| terracore-back | - | feat(api): keep the exit note for any reason |
| terracore-back | - | feat(api): add a safe profile photo upload, more id types and nit check |
| terracore-back | - | feat(api): give an animal its health back when a death exit is reverted |
| terracore-back | - | feat(api): register a death only through the exit with reason muerte |
| terracore-back | - | feat(api): require a note when an animal leaves for another reason |
| terracore-back | - | fix(security): allow the open-meteo hosts in the csp connect-src |
| terracore-back | #282 | fix(security): close the high priority findings of the code review |
| terracore-back | #281 | fix(security): keep a restricted user scoped after last facility removal |
| terracore-back | #278 | docs(docs): sync shared git flow text from dev-standards 0.6.2 |
| terracore-back | #272 | feat(api): admin-only phone and position, own email editable |
| terracore-back | #269 | feat(api): add basic finance for the semilla plan |
| terracore-back | #270 | fix(auth): let accounts without a password set the first one |
| terracore-back | #267 | fix(auth): make user invite atomic and hide Google placeholder farm name |
| terracore-back | #266 | fix(auth): normalize email case across signup, login and recovery |
| terracore-back | #265 | fix(deploy): allow Wompi in CSP, answer 429 JSON, restore real IP |
| terracore-back | #264 | fix(security): scope vaccine supply_used to live permitted supplies |
| terracore-back | #263 | fix(billing): charge a tenant at most once per day |
| terracore-back | #260 | docs(docs): list stale retry docstring as pending |
| terracore-back | - | 3 actualizaciones de dependencias |
| terracore-front | - | test(tests): raise the testing library async timeout to five seconds |
| terracore-front | - | test(tests): give the offline excel import the workbook parse timeout |
| terracore-front | - | feat(ui): move app install and version into the profile |
| terracore-front | #260 | feat(ui): add app features and repair the test suite |
| terracore-front | - | feat(ui): hide unavailable plans and align pro modules with semilla |
| terracore-front | - | feat: align crops and production forms, CSV specs, IdField and UI updates |
| terracore-front | - | fix(ui): complete pending app improvements |
| terracore-front | - | style(ui): format frontend changes |
| terracore-front | - | fix(ui): stabilize auth and module flows |
| terracore-front | - | feat(ui): complete local module improvements |
| terracore-front | - | fix(ui): restore salud export guards |
| terracore-front | - | fix(ui): clear branch lint blockers |
| terracore-front | - | fix(ui): restore valid syntax and formatting |
| terracore-front | - | feat(ui): add finance charts and history |
| terracore-front | - | feat(ui): link production import origins by name and show the discounted supply |
| terracore-front | - | feat(ui): link finance records and filter module tables |
| terracore-front | - | feat(ui): add dashboard charts and move modules onto shared components |
| terracore-front | - | refactor(ui): route every account banner through one component |
| terracore-front | - | revert(ui): keep this branch's trial guard until it adopts isExportBlocked |
| terracore-front | - | refactor(ui): take dev's trial guard, which already fixes the failed charge |
| terracore-front | - | feat(ui): share the list card, its filter bar and the history notice |
| terracore-front | - | fix(ui): drop the unfinished list panel swept into the supplies import fix |
| terracore-front | - | fix(auth): tell the user why the app signed them out |
| terracore-front | - | fix(api): give up on a request the server never answers |
| terracore-front | - | test(tests): type the sync indicator stand-in error as nullable |
| terracore-front | - | fix(ui): show a failed sync and offer to retry it |
| terracore-front | - | fix(ui): import supplies with their stock in one request |
| terracore-front | - | fix(auth): show the real reason when a google login fails |
| terracore-front | - | fix(ui): open the update-card modal for a failed charge |
| terracore-front | - | feat(ui): use one shared empty state across every module |
| terracore-front | - | feat(ui): give production batches a branch, an origin and stock exits |
| terracore-front | - | feat(ui): add sales, expenses, payments and personnel to semilla finance |
| terracore-front | - | docs(docs): document how a crop cycle closes |
| terracore-front | - | feat(ui): close crop cycles with their reason, losses and closing date |
| terracore-front | - | feat(ui): record typed health events with their place and product dose |
| terracore-front | - | style(ui): replace generic button icons with the module's own |
| terracore-front | - | feat(ui): add an expired vaccines card and fix the panel card links |
| terracore-front | - | feat(ui): say what failed on the error screen and align the 404 actions |
| terracore-front | - | feat(ui): keep unread notifications in step across the app |
| terracore-front | - | feat(ui): move tools, losses and suppliers onto the shared table |
| terracore-front | - | feat(ui): add the shared table engine and delete confirmation modal |
| terracore-front | - | feat(ui): point the login support link at the landing support page |
| terracore-front | - | style(ui): move the login card accent bar and glow to the bottom |
| terracore-front | - | feat(ui): drop the login tabs and restyle the floating form card |
| terracore-front | - | feat(ui): float the login form over an animated green backdrop |
| terracore-front | - | feat(ui): bring back the photo mosaic on the left of the login |
| terracore-front | #250 | fix(core): close the medium priority findings of the code review |
| terracore-front | - | feat(ui): put every action button on the shared button by role |
| terracore-front | - | feat(ui): require the HER-NNN id in the tool form |
| terracore-front | - | feat(ui): give crops a category, a name and a location |
| terracore-front | - | feat(ui): show live import progress and one id rule in every import |
| terracore-front | - | refactor(ui): use the shared column filters on every module page |
| terracore-front | - | feat(ui): show profitability per sold animal in finance |
| terracore-front | - | feat(ui): move every module's csv import to the shared modal |
| terracore-front | - | feat(ui): share the create and edit modal of the module forms |
| terracore-front | - | fix(tests): check the finance guide file without node modules |
| terracore-front | - | feat(ui): add empty states, scope dropdown and product filter to produccion |
| terracore-front | - | style(ui): align the text and icons of repeated buttons |
| terracore-front | - | feat(ui): add the semilla finance guide and align history period filters |
| terracore-front | - | feat(billing): show the days left in the trial card banner |
| terracore-front | - | fix(ui): list the whole team in the user filter and route imports |
| terracore-front | - | feat(ui): share the import rules, add templates to the shared import modal |
| terracore-front | - | fix(billing): stop printing a dash for a trial with no end date |
| terracore-front | - | fix(billing): load wompi acceptance documents without a cors preflight |
| terracore-front | - | feat(billing): detail the plan, its dates and usage on suscripcion |
| terracore-front | - | feat(ui): center the notifications modal and share the filter controls |
| terracore-front | - | style(ui): format the module pages touched by the shared toolbar |
| terracore-front | - | fix(ui): restore the module actions that d1fc603 reverted |
| terracore-front | - | feat(ui): take vaccines from insumos and rework the salud summary and table |
| terracore-front | - | feat(ui): share the module header actions and mobile filters |
| terracore-front | - | fix(ui): label every save button guardar cambios |
| terracore-front | - | refactor(ui): name the button variants by role and add tertiary |
| terracore-front | - | feat(ui): soften transitions, add skeletons and shared action buttons |
| terracore-front | - | style(ui): give each create button its module icon |
| terracore-front | - | feat(ui): show the verification result in the notifications |
| terracore-front | - | style(ui): put cancelar before dar de baja in the animal edit footer |
| terracore-front | - | fix(ui): count the same herd in the dashboard kpi and the animal donut |
| terracore-front | - | test(tests): type the verification test files as blob parts |
| terracore-front | - | feat(ui): close every modal with a text button instead of a top-right x |
| terracore-front | - | feat(ui): lock records of deactivated and deleted facilities |
| terracore-front | - | feat(ui): let an admin send their id and rut for a manual verification |
| terracore-front | - | feat(ui): color the animal type chips in the summary like the table icons |
| terracore-front | - | feat(ui): keep the health bar visible when the animal summary collapses |
| terracore-front | - | feat(ui): open and close the module summaries with a smooth transition |
| terracore-front | - | feat(ui): explain what deleting a user removes and reorder the sidebar |
| terracore-front | - | style(ui): pair email and phone in user cards and air the deactivate modal |
| terracore-front | - | style(ui): use dropdowns for access filters and open the access modal softly |
| terracore-front | - | feat(ui): one-column forms on phones and no X in the import modals |
| terracore-front | - | feat(ui): keep the profile open after a photo change and show it in the menu |
| terracore-front | - | feat(ui): edit facility type and state with dropdowns and manage access in a modal |
| terracore-front | - | feat(ui): show the phone country as text only, without flags |
| terracore-front | - | docs(docs): document photos, user cards, more id types and the nit rule |
| terracore-front | - | feat(ui): give the animal detail the same actions as its row |
| terracore-front | - | feat(ui): add profile photos, user cards and facility access in usuarios |
| terracore-front | - | style(ui): show the exit result as a signed list and clean the notes hint |
| terracore-front | - | feat(ui): add notes to every exit and lay the result in one row |
| terracore-front | - | style(ui): drop every em-dash, stack range filters and inline the health |
| terracore-front | - | feat(ui): restore health on revert and show the result of every exit |
| terracore-front | - | feat(ui): show the investment lost when an animal dies |
| terracore-front | - | feat(ui): show the animal type icon and register deaths only by exit |
| terracore-front | - | feat(ui): ask why an animal left when the exit reason is otro |
| terracore-front | - | feat(ui): widen a form field only when the field count is odd |
| terracore-front | - | style(ui): keep the required and offline notes below the form fields |
| terracore-front | - | style(ui): show the required and offline notes above the form fields |
| terracore-front | - | feat(ui): lay out every form modal in two columns |
| terracore-front | - | feat(ui): add dar de baja to edit, a sede filter and past-only birth range |
| terracore-front | - | feat(ui): show sede, entry date and exit in the animal detail |
| terracore-front | - | style(ui): open every detail modal as a centered card |
| terracore-front | - | feat(ui): move clear filters next to import and new animal |
| terracore-front | - | feat(ui): show the import column specs as cards on phones |
| terracore-front | - | style(ui): space out the lines of the import modal description |
| terracore-front | - | feat(ui): show the create button next to import on every width |
| terracore-front | - | feat(ui): rework the animals form, filters and csv import |
| terracore-front | - | style(ui): split example from description in the import spec table |
| terracore-front | - | style(ui): draw the tour close as an orange text link |
| terracore-front | - | style(ui): swap the styles of the tour close and previous buttons |
| terracore-front | - | test(tests): raise the vitest timeout to 15 s for the multi-step forms |
| terracore-front | - | feat(ui): show the panel date below the welcome message |
| terracore-front | - | fix(ui): start the offline tour text on its own line below the badge |
| terracore-front | - | fix(ui): show a single tour and let it be closed from its first step |
| terracore-front | - | fix(ui): keep the tour buttons on a single line |
| terracore-front | - | fix(ui): refresh the panel weather and date the forecast shown offline |
| terracore-front | - | docs(docs): document the panel weather greeting and the tour rules |
| terracore-front | - | feat(ui): welcome the user on the panel with the weather of the farm |
| terracore-front | - | feat(ui): close the tour with a secondary button and fit it to the tenant |
| terracore-front | - | fix(ui): center the empty-state charts inside their dashboard cards |
| terracore-front | - | feat(ui): link every dashboard card to its module with a verb label |
| terracore-front | #249 | fix(security): close the high priority findings of the code review |
| terracore-front | #246 | docs(docs): sync shared git flow text from dev-standards 0.6.2 |
| terracore-front | #243 | docs(docs): date the roadmap file and add 3 Later items |
| terracore-front | #237 | feat(ui): let any role edit own email in the profile modal |
| terracore-front | #233 | fix(ui): keep invite form open with the server error on failure |
| terracore-front | #234 | fix(ui): drop sample placeholder from company name field |
| terracore-front | #235 | feat(ui): semilla basic finance, required fields and decimal quantities |
| terracore-front | #232 | fix(auth): let google accounts create their first password |
| terracore-front | #231 | fix(ui): show profile document type and number in two columns |
| terracore-front | #229 | fix(core): report dropped offline edits and warn on account switch |
| terracore-front | #228 | fix(ui): suggest animal and crop codes past every taken code |
| terracore-front | #227 | fix(auth): clear login limit message, lowercase emails, confirm path |
| terracore-front | #226 | fix(billing): keep subscription screen reachable behind blocked states |
| terracore-front | - | 2 actualizaciones de dependencias |
| terracore-page | #163 | feat(ui): refresh landing hero, mobile showcase and plans |
| terracore-page | - | feat(ui): update landing showcase, motion scripts and e2e specs |
| terracore-page | - | style(ui): use primary green for footer column titles |
| terracore-page | - | feat(ui): refresh showcase, demo video, shell frame and page loader |
| terracore-page | - | feat(ui): rebuild the landing sections with the app components |
| terracore-page | - | docs(security): align legal and support pages with the waiting list |
| terracore-page | - | feat(ui): remove the lead form and its supabase connection |
| terracore-page | - | feat(ui): port the app's atoms and molecules to astro |
| terracore-page | - | feat(ui): cap the landing at the app's 1600px and match the nav panel |
| terracore-page | - | feat(ui): frame the landing as rounded panels like the app shell |
| terracore-page | - | feat(ui): drop the phone and whatsapp links from the footer |
| terracore-page | - | feat(ui): show the login link as an amber secondary button |
| terracore-page | - | feat(ui): turn nav and footer links into tertiary buttons |
| terracore-page | - | feat(ui): match the app button exactly and add the text action |
| terracore-page | - | feat(ui): port the app button and use it for every landing cta |
| terracore-page | - | feat(ui): replace app screenshots with captures of app improvements |
| terracore-page | - | feat(ui): align landing and legal pages with app improvements |
| terracore-page | #151 | feat(ui): add a support page with the contact channels |
| terracore-page | #146 | docs(docs): sync shared git flow text from dev-standards 0.6.2 |
| terracore-page | #131 | fix(ui): align landing copy with what the product does |
| terracore-page | #134 | docs(docs): refresh readme date and checkpoint |
| terracore-page | - | 4 actualizaciones de dependencias |

## 2026-10-04

| Repo | PR | Cambio |
|---|---|---|
| terracore-back | #259 | docs(docs): update docs with the 2026-10-04 implemented changes |
| terracore-back | #258 | feat(api): send alert notifications by WhatsApp with opt-in preferences |
| terracore-back | #257 | feat(api): implement roadmap items 2026-10-03 |
| terracore-back | #255 | docs(docs): add roadmap with pending product items |
| terracore-back | #254 | fix(billing): derive console mrr estimate from the plan prices |
| terracore-back | #252 | feat(api): signup profile data, phone and document type, google profile |
| terracore-back | #251 | feat(api): referral code on every signup, sync for all modules |
| terracore-back | #250 | feat(api): longer sessions, activity log, plan limits, admin sedes |
| terracore-back | #248 | docs(deploy): record that production starts with an empty database |
| terracore-back | #247 | docs(deploy): document live staging and add the prod readiness list |
| terracore-back | #245 | fix(deploy): publish the stg nginx on 2053 for Cloudflare |
| terracore-back | #244 | feat(deploy): build the backend image in CI and deploy it by digest |
| terracore-back | - | fix(deploy): reload nginx after recreating web or front |
| terracore-back | #238 | chore(deploy): isolate TerraCore resources on the shared VPS |
| terracore-back | #237 | fix(deploy): edit env files in place and document /opt/terracore |
| terracore-back | #235 | fix(deploy): recreate scheduler and celery services on stg deploys |
| terracore-back | #231 | fix(security): admin-only bulk deletes and stricter stock validation |
| terracore-back | #230 | fix(api): return vaccine stock on sync delete and guard absolute stock |
| terracore-back | #229 | fix(security): restrict facility on finance writes to permitted sites |
| terracore-back | #228 | docs(deploy): note that beat messages now expire |
| terracore-back | #226 | fix(billing): set trial end at signup and keep expired trials readable |
| terracore-back | #227 | fix(config): consume the celery queue and rotate container logs |
| terracore-back | #224 | docs(docs): import Shared git flow from dev-standards |
| terracore-back | #223 | fix(billing): protect licensed tenants and log errors to stdout |
| terracore-back | #222 | fix(db): allow reusing names of deleted suppliers and sites |
| terracore-back | #221 | fix(security): restrict facility on writes to permitted sites |
| terracore-back | #220 | fix(api): sync stock consumption and restock on vaccine delete |
| terracore-back | #219 | fix(security): gate tools in sync pull by plan |
| terracore-back | - | 3 actualizaciones de dependencias |
| terracore-front | #222 | docs(docs): update docs with the 2026-10-04 implemented changes |
| terracore-front | #221 | feat(ui): offline cross-module stock and WhatsApp preferences |
| terracore-front | #220 | feat(ui): implement roadmap items 2026-10-03 |
| terracore-front | #219 | docs(docs): add roadmap with pending product items |
| terracore-front | #217 | feat(ui): signup phone country code, document type and google profile |
| terracore-front | #216 | fix(auth): need a connection to change the password, with a clear notice |
| terracore-front | - | feat(ui): offline everywhere, sidebar and bottom menu, cultivos parity |
| terracore-front | #213 | docs(deploy): add per-environment build values and manual run notes |
| terracore-front | #212 | fix(ci): restore inline staging publish job in cd-staging |
| terracore-front | #210 | chore(config): bump dev-standards-ref, standardize commitlintrc/heading |
| terracore-front | #208 | feat(ui): redesign ui from claude design |
| terracore-front | #204 | ci(deps): bump dev-standards-ref to v0.5.0 |
| terracore-front | #200 | fix(ui): fix csv import label and hide bulk delete for operators |
| terracore-front | #202 | fix(auth): guard plan routes on password change and fix voseo |
| terracore-front | #201 | fix(ui): queue vaccine dose discount offline and refresh stock |
| terracore-front | #199 | ci(deploy): migrate docker-publish to shared-cd-docker-publish.yml |
| terracore-front | #197 | docs(docs): import Shared git flow from dev-standards |
| terracore-front | #196 | fix(core): show sync rejections and keep pending stock edits |
| terracore-front | #195 | fix(auth): add tenant inactive screen and admin guard for users |
| terracore-front | #194 | fix(ui): refresh token when loading salud veterinarians |
| terracore-front | #193 | fix(ui): scope animal health and filters by facility and Bogota date |
| terracore-front | #192 | fix(ui): align notification types and clarify total expenses |
| terracore-page | #129 | chore(config): bump dev-standards-ref to v0.6.0, standardize format |
| terracore-page | #125 | chore(config): remove dead hero counter and fix env and lefthook notes |
| terracore-page | #123 | docs(docs): import Shared git flow, trim GOVERNANCE.md dupes |
| terracore-page | #122 | fix(seo): align landing copy and docs with the current product |
| terracore-page | #116 | ci(ci): run ci jobs on the ephemeral lumina-w runner (#115) |
| terracore-page | #109 | docs(config): point the landing staging domain at www-stg (#108) |
| terracore-page | #95 | chore(deploy): promote dev to stg |

