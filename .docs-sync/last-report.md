# Reporte de sync incremental - 2026-09-26

Rango revisado: back `1e630e4..a51ef5e`, front `2fd0aad..1171c65`, page `abbfd15..a5e37fe`.

## Docs actualizados

| Doc | Cambio principal |
|---|---|
| `context-2026-09-26.md` | Ronda de hardening de seguridad del back (tenant resolution, logout, billing, sync, exports); `/sync/` reescrito para validar como el resto de la API; Sedes visible en todo plan; CI movido a runner self-hosted efímero y `.commitlintrc.json`/hooks ahora vienen de un paquete npm compartido (`@lumina-w/dev-standards`), no de copias manuales; corregida la IP del VPS en `docs/DEPLOYMENT.md`/README (known issue cerrado) |
| `status-2026-09-26.md` | ~20 fixes de seguridad y bugs movidos a "Resuelto"; cerrado el hallazgo de la IP del VPS y el de 48h/90 días de la landing; nuevo hallazgo: `SECURITY.md` de la landing sigue sin nombrar el proveedor de email (ahora Brevo, no Resend); `PROMOTE_TOKEN` reclasificado como confirmado solo en back (según checkpoint interno, sin evidencia directa), pendiente en front/page |
| `roadmap-2026-09-26.md` | Movidos a "Completado": hardening de seguridad, `/sync/` validado, Sedes en todo plan, export CSV uniforme por rol, import CSV en Salud Animal, filtros de Cultivos en backend, mejoras de sync offline, fix de IP del VPS, alineación 48h/90 días, migración de leads a Brevo/Supabase compartido, dev-standards, runner self-hosted |
| `data-model-2026-09-26.md` | Reescrita la sección de leads de la landing: tabla `public.leads` compartida con `okroot-page`/`luminaw-page` (antes `terracore_leads` propia), campos en inglés, sin IP, Brevo en vez de Resend, env vars solo en producción; `VaccineRecord.quantity_used` (migración `0010`, sin conexión con `LoteCost.health_cost`); `Supply.quantity` ahora de solo escritura al crear |
| `product-2026-09-26.md` | Sedes visible en todo plan (antes oculto en Semilla), límite de sedes activas por plan; Salud Animal con importación CSV; Cultivos con exportación CSV; suscripción con historial de pagos completo paginado y "quitar tarjeta"; detalle del mecanismo de sync offline mejorado |
| `rollback-main-2026-09-26.md` | Actualizado el bloqueo de `PROMOTE_TOKEN` (matiz: según checkpoint interno ya existiría en back, sin confirmar en front/page); nota sobre el renombrado de checks requeridos por los llamadores a `lumina-w/agents@v4` y el runner self-hosted efímero |

## Sin cambios

- `design-2026-09-26.md` no se tocó (queda como `design-2026-09-23.md`): no se encontró ningún cambio de tokens de color, tipografía ni componentes en el rango revisado. El único uso de color nuevo (barra de progreso del tour, badge "feature") reutiliza el ámbar ya documentado (`#D97706`).
- `business-model` (protegido): no se editó, per las reglas.

## Desincronizaciones corregidas

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| `context`/`rollback-main` | `docs/DEPLOYMENT.md` y README del back con IP `root@2.24.66.223` | Corregido a `deploy@77.37.49.224` (commit `5bc2e0b`, #178) | Known issue cerrado |
| `status` | Landing: FAQ/`SecuritySection` decían 48 h, Términos/Privacidad 90 días | Los tres ya dicen 90 días (page #104) | Hallazgo cerrado |
| `data-model` | Leads en `public.terracore_leads` propia, aviso por Resend | Tabla compartida `public.leads` (lumina-w), aviso por Brevo (page #111, #101) | Reescrito |
| `product` | Sedes: "No (1 sede implícita)" en Semilla | Sedes visible en todo plan, límite de sedes activas (front #167) | Corregido |

## Inconsistencias en los repos (solo reportar)

- Front: Cultivos obtuvo exportación CSV (commit `fe908df`) pero el botón de admin sigue con el bypass viejo (descarga directa sin pasar por el flujo de aprobación), a diferencia de Animales/Insumos/Herramientas/Producción ya corregidos en #177-#179.
- Landing: `SECURITY.md` no menciona el proveedor de email que usa `api/lead.ts` (antes Resend, ahora Brevo); el resto del alcance (esquema de Supabase, sin IP) sí quedó actualizado en el mismo commit (#111).
- Back: el `.claude/CHECKPOINT.md` (fechado 2026-09-23) no se actualizó durante este rango de ~27 commits; solo documenta el PR #176, anterior al lote de fixes de seguridad #197-#211.
- Back: `LoteCost.health_cost` sigue en 0 pese a que la migración `0010` ya expone `VaccineRecord.quantity_used` (el insumo descontado por vacuna); no hay código que conecte ambos datos.

## Dudas para la usuaria

- ¿El secret `PROMOTE_TOKEN` ya existe en `terracore-front` y `terracore-page`? El checkpoint interno del back sugiere que ahí sí existe, pero no hay forma de confirmarlo desde los repos clonados (sin acceso a la API de GitHub en este sync).
- ¿Se quiere unificar en el front el flujo de exportación CSV de Cultivos con el resto de módulos (hoy el admin de Cultivos sigue con el bypass viejo), o es una decisión de alcance deliberada?
- Con Sedes ahora visible en todo plan (antes oculto en Semilla), ¿el mensaje comercial/plan de precios necesita actualizarse? (`business-model`, protegido, no se tocó).

---
*Sincronizado: 2026-09-26 | Commits revisados: back `a51ef5e`, front `1171c65`, page `a5e37fe`*

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status, roadmap, data-model, product, design, rollback-main
- Docs generados por script: changelog-2026-09-26.md, checkpoint-2026-09-26.md
