# TerraCore - Comercial

> Última actualización: 2026-10-03
> Documento vivo, sin fecha en el nombre. La fecha de modificación va en esta cabecera.
> Contrastado con el audit de producto del plan Semilla (2026-10-02), hecho sobre la rama `stg` (back `64c2956`, front `14f4a59`, page `90e810f`). Donde este documento o `business-model` contradecían al audit, manda el audit. La landing se corrige en paralelo en `terracore-page` y no se toca desde aquí.
> Fuentes: `product-2026-10-03.md` (manda sobre funcionalidades disponibles), `business-model-jul-16.md` (solo oferta comercial), `context-2026-10-03.md`, `status-2026-10-03.md`, `roadmap-2026-10-03.md`, `data-model-2026-10-03.md`, y las decisiones editoriales del 2026-09-29.
> Regla: solo se documenta lo respaldado por el proyecto o por una decisión editorial fechada. Lo que no puede determinarse queda como [PENDIENTE].

## Reglas editoriales vigentes (decisión 2026-09-29)

1. `product` manda sobre las funcionalidades realmente disponibles. `business-model` define oferta comercial, pero no se usa para afirmar que una funcionalidad existe si `product` no la documenta como disponible.
2. Ante un conflicto entre documentos no se publica el claim hasta resolverlo. No se elige la versión más conveniente comercialmente.
3. Solo Semilla está disponible para trial; no existe prueba de Profesional ni de Enterprise por ningún flujo (audit). Decisión de la dueña (2026-10-03): a clientes solo se ofrecen Semilla y Profesional; Enterprise se oculta al cliente y no se presenta como disponible. Esto reemplaza la nota del 2026-09-29 según la cual Profesional estaba en desarrollo.
4. Una funcionalidad no desarrollada nunca se comunica como disponible. Puede mencionarse como futura solo con autorización pública explícita. Hoy no hay ninguna autorizada.
5. "-42%": claim no autorizado para contenido comercial hasta que se documenten metodología, fuente y evidencia verificable.
6. Información interna privada por defecto (ver "Información interna"). No se reproduce aquí.
7. Diferenciadores: solo capacidades verificables documentadas en `product`. Sin comparaciones con competidores.

## Posicionamiento y voz comercial (decisión 2026-09-29)

- Posicionamiento: software de gestión agroindustrial que centraliza la operación y la trazabilidad de empresas y fincas agropecuarias, y reemplaza la fragmentación entre Excel, cuadernos, WhatsApp y conocimiento disperso.
- Voz: profesional, experta, clara y cercana.
- Tratamiento: "usted" en toda la comunicación comercial de TerraCore.
- Recorrido de contenido: problemas operativos reales, educación y gestión, demostraciones del producto, funcionalidades verificadas, casos de uso, y contenido comercial hacia trial o demo.
- Roadmap: nada, salvo autorización pública explícita.

[ALERTA] "Trazabilidad" no aparece como funcionalidad en `product`. Se usa en el posicionamiento, pero no se afirma como funcionalidad específica hasta que `product` la documente.

## Objetivo comercial

Documentado:

- Validar el plan Semilla mediante el trial de 14 días sin tarjeta (`business-model`, fase 1).

Las metas numéricas (clientes, MRR, fechas de fases) son información interna y no se reproducen en este documento.

[PENDIENTE] Objetivo comercial vigente expresable sin cifras internas (por ejemplo, criterio de éxito cualitativo del trial).

## Oferta

### Disponibilidad

| Plan | Estado | Trial | Comunicación |
|---|---|---|---|
| Semilla | Disponible | Sí, 14 días sin tarjeta | Se comunica |
| Profesional | Se ofrece al cliente (decisión 2026-10-03). Sin flujo de compra ni de cambio de plan en la app: el plan cambia con un código de licencia o por edición manual en la consola interna (audit) | No | Se comunica solo lo que `product` documenta; [PENDIENTE] cómo se contrata y se cobra (ver Pendientes) |
| Enterprise | No se ofrece al cliente (se oculta en la landing; sigue en el código) | No | No se presenta como disponible ni contratable |

### Semilla (`product` para funcionalidades, `business-model` para condiciones)

Precio: COP $2,500,000 al mes (`business-model`).

Funcionalidades disponibles (`product`):

| Módulo | Detalle |
|---|---|
| Dashboard | Sí (funciona sin conexión) |
| Animales, Cultivos, Salud Animal | Según tipo de operación (ganadera, agrícola, mixta) |
| Insumos, Producción | Sí |
| Finanzas | Resumen + Histórico |
| Sedes | 1 sede (el tope cuenta también las inactivas) |
| Usuarios | Hasta 5 (cuentan inactivos e invitaciones sin aceptar) |
| Roles | Administrador, Operario |
| Importación CSV | Sí (con plantilla, solo rol Administrador, solo CSV separado por coma; Excel pendiente de producto) |
| Exportación CSV | No: Semilla no exporta en ningún módulo (decisión de producto, 2026-10-03) |
| Herramientas | No incluida |
| Suscripción | Plan, pago con Wompi, historial de pagos, quitar o actualizar tarjeta, cancelación con 30 días |

Condiciones comerciales (`business-model`):

- Implementación en 24 horas (setup básico, invitación de usuarios, capacitación mínima). Es un proceso humano, no verificable por código.
- Soporte por correo estándar, respuesta en 48 a 72 horas (`business-model`). El audit no la respalda: en el producto no hay canal, herramienta de tickets ni SLA, y la landing promete otra cosa (WhatsApp en menos de 24 horas hábiles). [PENDIENTE] decisión comercial: canal y tiempos por plan; no se comunica ningún tiempo hasta definirlo.
- Cancelación con 30 días de aviso.
- Sin mínimo de contrato.
- Trial de 14 días, sin tarjeta de crédito.

Al vencer el trial (`product`, audit): si hay método de pago se cobra el precio de lista completo (Semilla COP 2.500.000, sin IVA sumado, y la app no muestra el monto antes del cobro); sin tarjeta no se cobra y la cuenta queda en solo lectura; con cancelación programada no se cobra y la cuenta queda en solo lectura hasta la fecha efectiva; un cobro fallido deja la cuenta en solo lectura y se reintenta cada noche.

### Profesional y Enterprise (en desarrollo, referencia interna)

Oferta definida en `business-model`, no disponible. No usar en contenido público como plan contratable.

| Plan | Precio definido (COP, mensual) |
|---|---|
| Profesional | $5,000,000 |
| Enterprise | $10,000,000 |

Detalle de qué hay implementado por plan: `product`. Lo que `business-model` promete y `product` no documenta queda en "Claims no autorizados".

[PENDIENTE] Si los precios incluyen IVA. El código cobra el precio de lista sin sumar IVA y no emite factura ni recibo; la landing dice "IVA no incluido" y los Términos hablan de factura electrónica (Decreto 358 de 2020). Ninguna fuente define cómo se resuelve (audit 9.1).
[PENDIENTE] Facturación anual y descuentos anuales. Los Términos los prometen; el producto solo cobra un ciclo mensual de 30 días. No se comunican.
[PENDIENTE] Cómo se compra o se cambia de plan: no existe flujo en la app (licencia o consola), y "Probar profesional" lleva a la landing.
[PENDIENTE] Si el monto del cobro de fin de trial debe mostrarse en la app.
[PENDIENTE] Términos del programa de referidos y comisiones (`business-model` los menciona sin condiciones; existe `Tenant.referral_code`).
[PENDIENTE] Cuándo y cómo se comunicará el lanzamiento de Profesional y Enterprise.

## Cliente ideal

Documentado:

- Empresa o finca del sector agropecuario colombiano (`product`).
- Semilla: operación pequeña de 2 a 3 personas que quiere probar antes de invertir y salir de Excel y WhatsApp (`business-model`). Límite del plan: 5 usuarios y 1 sede activa (`product`).
- Foco geográfico: Urabá (`product`).
- Comprador (decisión 2026-09-29): dueño, gerente o administrador responsable de la operación.
- Criterios de descalificación: no se definen por ahora (decisión 2026-09-29).
- Tipo de operación: ganadera, agrícola o mixta; el producto adapta los módulos visibles.

No se documenta como cliente ideal actual el de Profesional (operación mixta compleja, equipo de 5 a 10) ni el de Enterprise (multiubicación): sus planes están en desarrollo.

[PENDIENTE] Tamaño de operación medido (hectáreas, cabezas de ganado, empleados) del cliente Semilla.
[PENDIENTE] Revisión del cliente objetivo (`product` lo marca "pendiente de revisión").

## Problemas que resolvemos

Documentado (`product`, `business-model`):

- Registro en Excel, cuadernos y WhatsApp, reemplazado por un sistema centralizado de inventario (animales, insumos), cultivos, producción, salud animal, sedes y finanzas.
- Fragmentación de la operación entre Excel, cuadernos, WhatsApp y conocimiento disperso (posicionamiento, decisión 2026-09-29).
- Equipos con más de una persona que registran datos: roles Administrador y Operario.

[PENDIENTE] Dolores del cliente en sus propias palabras. No hay investigación documentada.
[PENDIENTE] Costo del problema en cifras verificadas.
[PENDIENTE] Problemas por segmento.

## Diferenciadores

Capacidades verificables documentadas en `product` y disponibles en Semilla. No hay comparación con competidores.

- Trabajo sin conexión con sincronización en Animales, Cultivos, Insumos, Producción, Salud Animal (vacunas) y Sedes; el Panel y las cifras de Finanzas de Semilla se calculan en el dispositivo. Cada registro se versiona y los conflictos se detectan. Siempre requieren conexión: ingreso, registro, cambio de contraseña, licencia y pago con tarjeta. (Corrige la versión anterior, que decía que Cultivos, Finanzas, Sedes y Dashboard requerían conexión.)
- Módulos que se adaptan al tipo de operación: ganadera ve Animales y Salud Animal, agrícola ve Cultivos, mixta ve todo.
- Alcance por sede: con una sede activa, cada pantalla filtra por esa sede y lo indica con una etiqueta de alcance. En Semilla (tope de 1 sede) el selector de sede no aparece, así que este diferenciador solo se ve con Profesional.
- Importación CSV con plantilla en Animales, Cultivos, Insumos, Producción y Salud Animal (solo Administrador, solo CSV con coma; la coma decimal tiene un defecto conocido en Animales e Insumos).
- Alertas de próxima dosis de vacunas dentro de la app (pestaña Alertas y calendario) una vez el usuario registra la fecha de próxima dosis (decisión 2026-10-03).
- Roles con permisos: Administrador y Operario en Semilla.
- Trial de 14 días sin tarjeta y cancelación con 30 días de aviso.

Documentadas en `product` pero no disponibles en Semilla (no usar como diferenciador hoy): exportación CSV con flujo de aprobación, herramientas, rol Colaborador.

## Proceso de conversión

Disponible hoy (Semilla):

1. Landing de TerraCore.
2. Trial de 14 días sin tarjeta, self-serve.
3. Implementación en 24 horas.
4. Al vencer el trial: cobro si hay método de pago; cancelación programada sin cobro.

Captura de leads: el formulario `#demo` de la landing guarda el lead en Supabase (`public.leads`) y avisa por correo con Brevo. Campos: nombre, correo, teléfono, empresa, región, tamaño de operación, consentimiento obligatorio (`context`, `data-model`).

Profesional y Enterprise: no hay proceso vigente porque los planes están en desarrollo.

El contenido comercial apunta a trial o demo (decisión 2026-09-29); solo el trial está documentado como disponible.

[PENDIENTE] Definición de "demo": qué incluye, quién la da y cómo se agenda.
Sin método de pago y sin cancelación programada, al vencer el trial la cuenta queda en solo lectura y no se cobra (audit). [PENDIENTE] Decidir si eso se comunica así y qué mensaje recibe el cliente (los avisos de prueba son solo notificaciones dentro de la app, no correo, y solo para quien se registró).
[PENDIENTE] Tiempo de respuesta y seguimiento de un lead entrante.
[PENDIENTE] Uso comercial de los códigos de licencia (`LicenseCode`): quién los entrega y cuándo.
[PENDIENTE] Prospección activa: ningún doc la define.

## CTAs y URLs

| Elemento | Valor | Fuente |
|---|---|---|
| Landing | https://terracoreapp.co | `context` |
| App en producción | https://app.terracoreapp.co ([NO VERIFICADO]: `CLAUDE.md` del back dice que la app vive en el apex `terracoreapp.co`; los documentos de despliegue dicen `app.terracoreapp.co`) | `context`, audit |
| Staging | https://stg.terracoreapp.co | `context` |
| Formulario de leads | Ancla `#demo` de la landing (`ContactForm.astro`), endpoint `/api/lead` | `context` |
| CTA principal | Trial de 14 días sin tarjeta (Semilla) | `product` |
| Correo comercial | contact@luminaw.co | `business-model` |
| Login | Google OAuth o correo y contraseña | `context` |

El formulario "Contáctanos" y el correo estaban definidos en `business-model` como canal de compra de Enterprise. Mientras Enterprise esté en desarrollo no se presenta como canal de compra.

[PENDIENTE] Texto exacto de cada botón de la landing.
[PENDIENTE] URL de registro o inicio del trial.
[PENDIENTE] URL de precios y de Términos y Privacidad.
[PENDIENTE] Dominio de staging de la landing (`changelog` cita "www-stg"; `context` no lo lista).
[PENDIENTE] Teléfono, WhatsApp o agenda. Perfiles de redes sociales.

## Objeciones

No hay objeciones documentadas.

Compromisos documentados de Semilla que se pueden citar (no son objeciones registradas):

- Cancelación con 30 días de aviso.
- Sin mínimo de contrato.
- Trial de 14 días sin tarjeta.
- Implementación en 24 horas.
- Ventana de 90 días para entrega y borrado de datos (Términos y Privacidad, `status` #104): es lo que dicen los textos, pero el audit no la encuentra en el producto (ver "No autorizados").
- La cancelación no borra datos: el corte se aplica y la cuenta queda en solo lectura hasta la fecha efectiva (`data-model`, `product`).

[PENDIENTE] Lista de objeciones reales recibidas y respuesta aprobada a cada una.

## Claims comerciales

### Autorizados (verificados en `product`, disponibles en Semilla)

| Claim | Fuente |
|---|---|
| Trial de 14 días sin tarjeta, solo plan Semilla | `product`, decisión 2026-09-29 |
| Funciona sin conexión en Animales, Cultivos, Insumos, Producción, Salud Animal (vacunas) y Sedes; Panel y Finanzas de Semilla se calculan en el dispositivo | `product`, audit |
| Alertas de próxima dosis de vacunas en la app (Alertas y calendario), una vez registrada la fecha | `product`, decisión 2026-10-03 |
| Módulos según tipo de operación (ganadera, agrícola, mixta) | `product` |
| Semilla: 1 sede activa y hasta 5 usuarios | `product` |
| Roles Administrador y Operario en Semilla | `product` |
| Importación CSV con plantilla (solo Administrador, solo CSV con coma; no decir "desde Excel") | `product`, audit |
| Finanzas en Semilla: Resumen + Histórico | `product` |
| Cancelación con 30 días de aviso, pago con Wompi, historial de pagos | `product` |
| Sin mínimo de contrato, implementación en 24 horas (proceso humano, no verificable por código) | Oferta en `business-model` |

### No autorizados: no usar en contenido público

| Claim | Motivo |
|---|---|
| "-42%" (cualquier redacción) | Sin metodología, fuente ni evidencia verificable. Autorizable solo tras documentarlo (decisión 2026-09-29) |
| Profesional o Enterprise como planes disponibles, contratables o con trial | En desarrollo (decisión 2026-09-29) |
| Ranking de rentabilidad de lotes | Está en `business-model`; `product` no lo documenta |
| Alertas automáticas de costo acumulado contra ingresos proyectados | Está en `business-model`; `product` no lo documenta |
| Costos fijos y variables, mano de obra y salud por lote | Hoy en 0 (`context`) |
| Finanzas completa, por plan o por sede | `product` solo documenta pestañas por plan; `/finance/statements/` solo consolidado (`context`) |
| Tratamientos de Salud Animal; que TerraCore "agenda el refuerzo y actualiza el estado de salud del animal"; avisos automáticos de vacunas por correo o push | No existen: la próxima dosis la escribe el usuario, no hay módulo de tratamientos y los trabajos programados de las 22:00 y 00:01 no emiten nada (audit). Las alertas dentro de la app sí existen (ver Autorizados) |
| Soporte con tiempos de respuesta por plan (48 a 72 h, 24 a 48 h, 24 h, "WhatsApp en menos de 24 horas hábiles") | Sin canal, herramienta ni SLA en el producto; `business-model` y landing se contradicen (audit) |
| "Copia de seguridad automática cada noche" | El último volcado verificado de producción era de 24 KB, la copia externa está apagada, no hay restauración probada y stg no tiene respaldos (audit) |
| Export completo en CSV y borrado de datos a los 90 días del cierre de la cuenta | No hay función de cierre de cuenta, ni exportación completa, ni borrado (audit); Semilla no exporta |
| "Importas tu inventario desde Excel" | Solo CSV separado por coma; Excel está pendiente de producto (decisión 2026-10-03) |
| Facturación mensual o anual, descuentos por contratación anual, factura electrónica (Decreto 358 de 2020), "IVA no incluido" | Solo existe cobro mensual de 30 días, sin IVA sumado, sin factura ni recibo (audit) |
| "Pedido programado" de insumos, "rentabilidad visible en el dashboard" | No existen (audit); la rentabilidad por lote es de Profesional en Finanzas |
| "Siempre accesible 24/7" | Los Términos hablan de mejor esfuerzo, sin SLA |
| Cifras de ejemplo del hero y de los módulos (88, 3.202, 9.274, 6, +18%) | Son ejemplos fijos, no datos reales (audit) |
| Reportes a medida, exportación para contabilidad, API para ERP, DIAN/NIIF | Roadmap no autorizado para comunicación pública |
| SLA formal 99.9% | Descartado en `business-model` |
| Onboarding "sin errores" | Sin evidencia |
| Exportación CSV como beneficio de Semilla | Semilla no la incluye (`product`) |
| Testimonios o casos de cliente | No hay ninguno documentado |
| Comparaciones con competidores | No documentadas |

## Roadmap

Funcionalidades futuras autorizadas para comunicación pública: ninguna.

[PENDIENTE] Lista de funcionalidades futuras que la fundadora autorice comunicar, con la redacción aprobada.

## Información interna

Privada por defecto. No se usa en contenido público ni se reproduce en este documento:

- CAC
- LTV
- churn
- MRR
- metas comerciales internas
- rentabilidad interna
- proyecciones financieras
- métricas internas equivalentes

Estos datos viven en `business-model` (protegido). Solo se usan en contenido público con autorización explícita posterior.

## Contradicciones abiertas (no se convierten en claims)

- Geografía: `product` menciona expansión a Antioquia y Cundinamarca; `business-model` solo Antioquia. No se comunica expansión.
- Trial en código: resuelto por el audit en la app: cualquiera que se registra obtiene 14 días de Semilla y no existe prueba de Profesional ni de Enterprise por ningún flujo. Sigue abierto el mensaje de la landing, que vende "diagnóstico gratis y luego 14 días" (la landing se corrige en paralelo).
- Oferta de planes: la decisión 2026-10-03 ofrece Semilla y Profesional y oculta Enterprise; `business-model` y la landing publicada pueden seguir mostrando los tres. No se comunica Enterprise.
- Soporte por plan: `business-model` (correo 48 a 72 h en Semilla, 24 a 48 h en Profesional) contra la landing (WhatsApp, menos de un día hábil, 24 h). No se publica ningún tiempo.
- Landing pública: según `business-model` la landing ya publicó los tres planes. Eso contradice las decisiones 2026-09-29 y 2026-10-03 y no se puede verificar desde este repo (la landing se corrige en paralelo).
- Finanzas de Semilla: `business-model` dice "P&L mensual + patrimonio estimado"; `product` dice "Resumen + Histórico". Se usa `product`.
- Pilotos en Urabá: `business-model` los cita como origen del "-42%". Su existencia y alcance no están documentados; `status` marca "clientes pagando" como pendiente de confirmar.
- Trazabilidad: el posicionamiento la incluye por decisión, pero `product` no la documenta como funcionalidad. No se afirma como funcionalidad específica.
- Demo: el contenido apunta a trial o demo, y solo el trial está documentado como disponible.
- Propuesta de valor: `product` dice conservarla del 2026-07-16 y el documento no la contiene.
