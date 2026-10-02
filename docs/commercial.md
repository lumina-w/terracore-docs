# TerraCore - Comercial

> Última actualización: 2026-09-29
> Documento vivo, sin fecha en el nombre. La fecha de modificación va en esta cabecera.
> Fuentes: `product-2026-09-29.md` (manda sobre funcionalidades disponibles), `business-model-jul-16.md` (solo oferta comercial), `context-2026-09-29.md`, `status-2026-09-29.md`, `roadmap-2026-09-29.md`, `data-model-2026-09-26.md`, y las decisiones editoriales del 2026-09-29.
> Regla: solo se documenta lo respaldado por el proyecto o por una decisión editorial fechada. Lo que no puede determinarse queda como [PENDIENTE].

## Reglas editoriales vigentes (decisión 2026-09-29)

1. `product` manda sobre las funcionalidades realmente disponibles. `business-model` define oferta comercial, pero no se usa para afirmar que una funcionalidad existe si `product` no la documenta como disponible.
2. Ante un conflicto entre documentos no se publica el claim hasta resolverlo. No se elige la versión más conveniente comercialmente.
3. Solo Semilla está disponible para trial. Profesional y Enterprise siguen en desarrollo y no se presentan como disponibles para contratación o uso.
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
| Profesional | En desarrollo | No | No se presenta como disponible ni contratable |
| Enterprise | En desarrollo | No | No se presenta como disponible ni contratable |

### Semilla (`product` para funcionalidades, `business-model` para condiciones)

Precio: COP $2,500,000 al mes (`business-model`).

Funcionalidades disponibles (`product`):

| Módulo | Detalle |
|---|---|
| Dashboard | Sí |
| Animales, Cultivos, Salud Animal | Según tipo de operación (ganadera, agrícola, mixta) |
| Insumos, Producción | Sí |
| Finanzas | Resumen + Histórico |
| Sedes | 1 sede activa |
| Usuarios | Hasta 5 |
| Roles | Administrador, Operario |
| Importación CSV | Sí (con plantilla) |
| Exportación CSV | No incluida |
| Herramientas | No incluida |
| Suscripción | Plan, pago con Wompi, historial de pagos, quitar o actualizar tarjeta, cancelación con 30 días |

Condiciones comerciales (`business-model`):

- Implementación en 24 horas (setup básico, invitación de usuarios, capacitación mínima).
- Soporte por correo estándar, respuesta en 48 a 72 horas.
- Cancelación con 30 días de aviso.
- Sin mínimo de contrato.
- Trial de 14 días, sin tarjeta de crédito.

Al vencer el trial (`product`): si hay método de pago se cobra; con cancelación programada no se cobra y la cuenta queda en solo lectura hasta la fecha efectiva; un cobro fallido se reintenta cada día.

### Profesional y Enterprise (en desarrollo, referencia interna)

Oferta definida en `business-model`, no disponible. No usar en contenido público como plan contratable.

| Plan | Precio definido (COP, mensual) |
|---|---|
| Profesional | $5,000,000 |
| Enterprise | $10,000,000 |

Detalle de qué hay implementado por plan: `product`. Lo que `business-model` promete y `product` no documenta queda en "Claims no autorizados".

[PENDIENTE] Si los precios incluyen IVA.
[PENDIENTE] Facturación anual o descuentos. No hay ninguna mención.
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

- Trabajo sin conexión con sincronización en Animales, Insumos, Producción y Salud Animal (vacunas). Cada registro se versiona y los conflictos se detectan. Cultivos, Finanzas, Sedes y Dashboard requieren conexión.
- Módulos que se adaptan al tipo de operación: ganadera ve Animales y Salud Animal, agrícola ve Cultivos, mixta ve todo.
- Alcance por sede: con una sede activa, cada pantalla filtra por esa sede y lo indica con una etiqueta de alcance.
- Importación CSV con plantilla en los módulos que la incluyen.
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
[PENDIENTE] Qué pasa al vencer el trial si no hay método de pago y no hay cancelación programada.
[PENDIENTE] Tiempo de respuesta y seguimiento de un lead entrante.
[PENDIENTE] Uso comercial de los códigos de licencia (`LicenseCode`): quién los entrega y cuándo.
[PENDIENTE] Prospección activa: ningún doc la define.

## CTAs y URLs

| Elemento | Valor | Fuente |
|---|---|---|
| Landing | https://terracoreapp.co | `context` |
| App en producción | https://app.terracoreapp.co | `context` |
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
- Ventana de 90 días para entrega y borrado de datos (Términos y Privacidad, `status` #104).
- La cancelación no borra datos: el corte se aplica y la cuenta queda en solo lectura hasta la fecha efectiva (`data-model`, `product`).

[PENDIENTE] Lista de objeciones reales recibidas y respuesta aprobada a cada una.

## Claims comerciales

### Autorizados (verificados en `product`, disponibles en Semilla)

| Claim | Fuente |
|---|---|
| Trial de 14 días sin tarjeta, solo plan Semilla | `product`, decisión 2026-09-29 |
| Funciona sin conexión en Animales, Insumos, Producción y Salud Animal (vacunas) | `product` |
| Módulos según tipo de operación (ganadera, agrícola, mixta) | `product` |
| Semilla: 1 sede activa y hasta 5 usuarios | `product` |
| Roles Administrador y Operario en Semilla | `product` |
| Importación CSV con plantilla | `product` |
| Finanzas en Semilla: Resumen + Histórico | `product` |
| Cancelación con 30 días de aviso, pago con Wompi, historial de pagos | `product` |
| Sin mínimo de contrato, implementación en 24 horas, soporte por correo en 48 a 72 horas (Semilla) | Oferta en `business-model` |
| Ventana de 90 días para entrega y borrado de datos | `status` (#104) |

### No autorizados: no usar en contenido público

| Claim | Motivo |
|---|---|
| "-42%" (cualquier redacción) | Sin metodología, fuente ni evidencia verificable. Autorizable solo tras documentarlo (decisión 2026-09-29) |
| Profesional o Enterprise como planes disponibles, contratables o con trial | En desarrollo (decisión 2026-09-29) |
| Ranking de rentabilidad de lotes | Está en `business-model`; `product` no lo documenta |
| Alertas automáticas de costo acumulado contra ingresos proyectados | Está en `business-model`; `product` no lo documenta |
| Costos fijos y variables, mano de obra y salud por lote | Hoy en 0 (`context`) |
| Finanzas completa, por plan o por sede | `product` solo documenta pestañas por plan; `/finance/statements/` solo consolidado (`context`) |
| Tratamientos y alertas de Salud Animal | Están en `business-model`; `product` solo documenta registro de vacunas |
| Reportes a medida, exportación para contabilidad, API para ERP, DIAN/NIIF | Roadmap no autorizado para comunicación pública |
| SLA formal 99.9% | Descartado en `business-model` |
| Onboarding "sin errores" | Sin evidencia |
| Cultivos o Finanzas sin conexión | No tienen offline (`product`) |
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
- Trial en código: `product` decía que el trial otorga el acceso del plan que se prueba. La decisión 2026-09-29 limita el trial a Semilla. Falta verificar que la landing y la app no permitan iniciar trial de Profesional o Enterprise.
- Landing pública: según `business-model` la landing ya publicó los tres planes. Eso contradice la decisión 2026-09-29 y no se puede verificar desde este repo.
- Finanzas de Semilla: `business-model` dice "P&L mensual + patrimonio estimado"; `product` dice "Resumen + Histórico". Se usa `product`.
- Pilotos en Urabá: `business-model` los cita como origen del "-42%". Su existencia y alcance no están documentados; `status` marca "clientes pagando" como pendiente de confirmar.
- Trazabilidad: el posicionamiento la incluye por decisión, pero `product` no la documenta como funcionalidad. No se afirma como funcionalidad específica.
- Demo: el contenido apunta a trial o demo, y solo el trial está documentado como disponible.
- Propuesta de valor: `product` dice conservarla del 2026-07-16 y el documento no la contiene.
