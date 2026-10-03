# BUSINESS_MODEL.md

> Última actualización: 16 de julio de 2026 · Reconfirmado sin cambios: 26 de julio de 2026
> Decisiones finalizadas: precios, planes, Finanzas por nivel (en desarrollo activo, vendida en los 3 planes), soporte Enterprise, políticas de cancelación y plazos, trial de 14 días, importación/exportación CSV por plan

## Segmentación de clientes

TerraCore se posiciona para tres segmentos de empresas/fincas medianas en Colombia:

| Segmento | Perfil | Plan recomendado |
|----------|--------|------------------|
| Validación de producto | Operación pequeña (2-3 personas), quiere probar antes de invertir | Semilla |
| Operación mixta compleja | Ganadería + agricultura, equipo de 5-10 con roles especializados (veterinario, agrónomo, capataz) | Profesional |
| Empresa multiubicación | Múltiples fincas/sedes, integración con contabilidad, compliance y reportería avanzada | Enterprise |

---

## Importación y exportación CSV por plan

Regla transversal a todos los planes:

- **Importación CSV**: incluida en todos los planes para todos los módulos, EXCEPTO Salud Animal, Usuarios y Suscripción.
- **Exportación CSV**: incluida solo en Profesional y Enterprise. Semilla no tiene exportación CSV.

Aplica a: Animales, Insumos, Herramientas (donde el plan incluya el módulo), Producción, Finanzas.

---

## Planes de servicio

### Plan Semilla — COP $2,500,000/mes

Descripción: Entrada al producto para validar. Finca o equipo pequeño que quiere escapar de Excel/WhatsApp.

Módulos incluidos:
- Animales (inventario completo, CRUD, importación CSV)
- Insumos (inventario y movimientos auditables, importación CSV)
- Salud Animal (vacunas, tratamientos, alertas)
- Producción (bitácora de lotes, importación CSV)
- Finanzas (P&L mensual + patrimonio estimado, solo lectura, importación CSV)
- Dashboard (KPIs, actividad reciente)

Módulos excluidos:
- Herramientas (no necesario en operaciones pequeñas)

Nota: Semilla no incluye exportación CSV (solo importación).

Límites:
- 1 sede única
- 5 usuarios máximo
- Roles disponibles: Admin, Operario (no Readonly)

Plazo de implementación: 24 horas (setup básico, invitación usuarios, capacitación mínima)

Acceso: Trial de 14 días, sin tarjeta de crédito. Mecanismo único de acceso — reemplaza selección manual de pilotos.

Soporte: Email estándar (respuesta 48-72h)

Cancelación: 30 días de aviso

Commitment: Meses sin mínimo de contrato. Validación rápida.

---

### Plan Profesional — COP $5,000,000/mes

Descripción: Para operaciones medianas con complejidad de múltiples roles y especialidades.

Módulos incluidos:
- Todos de Semilla (con importación y exportación CSV donde aplique)
- Herramientas (inventario de equipos, mantenimiento, costos, importación y exportación CSV)
- Finanzas Básica (ver detalle abajo)
- Usuarios (gestión de equipo, roles, invitaciones)
- Suscripción (cambios de plan, facturación)

Finanzas Profesional (incluida, en desarrollo activo):
- P&L por período (ingresos, gastos, utilidad)
- Costo y margen por lote de producción
- Ranking de rentabilidad (qué lotes ganan más)
- Gestión de proveedores y compras
- Alertas automáticas si costo acumulado > ingresos proyectados

Múltiples sedes y permisos:
- Hasta 5 sedes con permisos por sede
- Asignación de usuarios por sede con permisos configurables
- Vista consolidada o por sede

Usuarios y roles:
- Hasta 10 usuarios con roles configurables
- Roles: Admin, Operario, Readonly (asignables por sede)
- Ideal para: veterinario + agrónomo + capataz + encargado insumos

Migración de datos: incluida (importación desde Excel/sistemas legacy, más allá de las plantillas CSV estándar).

Plazo de implementación: 3-5 días (onboarding módulos avanzados, importación datos legacy, validación workflows)

Soporte: Email prioritario (respuesta máximo 24-48h)

Cancelación: 30 días de aviso

Objetivo: Finca o empresa con operación mixta, equipo administrativo especializado, necesidad de registrar costos y márgenes.

---

### Plan Enterprise — COP $10,000,000/mes

Descripción: Para empresas con múltiples sedes, integración de sistemas legacy, y reportería regulatoria/compliance.

Módulos incluidos:
- Todos de Profesional
- Finanzas Avanzada (ver detalle abajo)

Finanzas Enterprise (incluida, en desarrollo activo):
- P&L completo con estructura de costos fijos y variables
- Registro y análisis de pérdidas (enfermedades, mortalidad, desperdicio)
- Reportes a medida (exportación con formatos para contabilidad)
- API para integración con sistemas ERP o contabilidad (futuro)
- Base y preparación para integración DIAN/NIIF (futuro, no incluido en MVP)

Infraestructura y soporte:
- Usuarios y sedes ilimitadas
- Soporte prioritario: respuesta máximo 24 horas en issues críticos
- Implementación dedicada: Valentina + cliente en 5-7 sesiones de 1h (onboarding sin errores)
- Revisiones operacionales trimestrales (consultoría sobre optimización)
- Prioridad en desarrollo de bugs si afectan operación crítica
- Integración manual de datos históricos desde Excel/sistemas legacy

Migración de datos: incluida (integración manual de datos históricos desde Excel/sistemas legacy).

Plazo de implementación: Personalizado — definido en consultoría inicial (típicamente 5-7 días)

Contacto: Formulario "Contáctanos" en landing + email contact@luminaw.co (no compra directa)

Cancelación: 30 días de aviso

Objetivo: Empresa agroindustrial con múltiples unidades de negocio, equipo administrativo grande, necesidad de integración con sistemas existentes y reportería compleja.

---

## Presupuesto y rentabilidad esperada

Por plan (hipótesis):

| Plan | Precio mensual | Clientes por mes (meta) | Ingresos MRR | Churn esperado | Rentabilidad mes 12 |
|------|---|---|---|---|---|
| Semilla | COP $2.5M | 5 | COP $12.5M | 20% (validación rápida) | COP $10M (~80%) |
| Profesional | COP $5M | 3 | COP $15M | 8% (lock-in mayor) | COP $13.8M (~92%) |
| Enterprise | COP $10M | 1 | COP $10M | 3% (inversión del cliente) | COP $9.7M (~97%) |
| **Total** | — | **9** | **COP $37.5M** | — | **COP $33.5M** |

Nota: Hipótesis conservadora. Asumir validación con pilotos reales en Q4 2026.

---

## Decisiones comerciales finalizadas (16 de julio de 2026)

| Decisión | Resultado | Justificación |
|----------|-----------|-------------|
| SLA de Enterprise | No hay SLA formal 99.9%. Ofertar soporte prioritario 24h + implementación dedicada. | Realista para MVP con 1 founder. SLA formal requiere infraestructura redundante y equipo ops 24/7 — futuro. |
| Plazo de implementación | Variable: Semilla 24h, Profesional 3-5d, Enterprise personalizado | Diferencia por complejidad. Defendible y comunicable. |
| Política de cancelación | 30 días de aviso en todos los planes | Reduce churn emocional, predecible para MRR, estándar en B2B agrícola. |
| Cifra de impacto −42% | Mantenida con disclaimer: "Clientes piloto en Urabá reportan..." | Honesto, defendible, genera confianza sin fanfarronería. Validando en curso. |
| Finanzas por plan | Vendida en los 3 planes desde el 16 de julio de 2026, en desarrollo activo (no completa en producción aún) | Alineación con landing ya publicada. Riesgo aceptado: primer cliente puede firmar antes de que el módulo esté terminado. |
| Trial de acceso | 14 días, sin tarjeta de crédito, self-serve. Único mecanismo de piloto — reemplaza selección manual de pilotos gratis. | Reduce fricción de entrada, acelera meta del 30 de agosto. |
| Límites de Profesional | 5 sedes, 10 usuarios máximo (no ilimitados) | Alineación con landing ya publicada. |
| Migración de datos | Incluida en Profesional y Enterprise, no en Semilla | Alineación con landing ya publicada. |

---

## Verificación 26 de julio de 2026 — auditoría landing vs producto

Reconfirmado sin cambios: **Profesional es 5 sedes, 10 usuarios máximo** (fila
"Límites de Profesional" arriba). No hubo redecisión — el número correcto
siempre fue este.

Encontrado en la auditoría de código de esa fecha, pendiente de corregir
(no se toca este documento de negocio, solo se deja registrado):

- `terracore-page/src/utils/constants.ts` — el campo `operationSize` de
  `PLANS[1]` (Profesional) dice "2 a 3 sedes, hasta 15 personas", que
  contradice el propio `features` del mismo plan ("5 sedes", "10 usuarios")
  y esta tabla. Corregir `operationSize` a 5 sedes / 10 usuarios.
- `terracore-front/src/lib/planRecommendation.ts:9` y
  `terracore-front/src/components/.../TrialBlockModal.tsx:37` — muestran
  "3 sedes · hasta 15 usuarios" en el modal de upgrade que ve el usuario
  bloqueado. Corregir a 5 / 10.

Decisión adicional tomada el 26 de julio, pendiente de reflejar aquí en una
próxima revisión de este documento: el permiso "por sede" de Profesional
(fila "Múltiples sedes y permisos" y "Roles ... asignables por sede" en la
sección del plan Profesional arriba) se define como **acceso** de un usuario
a una sede, no un **rol distinto por sede**. La redacción actual de este
documento ("Readonly asignables por sede") sugiere rol-por-sede y quedó
desactualizada frente a esta decisión — no se edita todavía esa sección
porque requiere revisión completa, no un cambio de una palabra.

---

## Roadmap de monetización

Fase 1 (Ago-Sep 2026): Validación Semilla en Urabá vía trial de 14 días (mecanismo único de acceso, sin tarjeta de crédito). Meta: 3-5 Semilla pagando al cierre del trial.

Fase 2 (Oct-Dic 2026): Onboarding Profesional. Expansión a Antioquia. Primer Enterprise exploratorio.

Fase 3 (Q1 2027): Finanzas avanzada terminada y estable en prod. DIAN/NIIF base. Piloto Enterprise con empresa mediana.

Fase 4 (Q2+ 2027): Marketplace de proveedores. Integraciones API. Modelo de partner/reseller.

---

## Costo de adquisición (CAC) y LTV

Estrategia GTM: Direct B2B consultativo (no self-serve para Profesional/Enterprise; Semilla ahora es self-serve vía trial). Referral bonus + comisiones.

CAC hipotético:
- Semilla: COP $200K (low-touch, LinkedIn + Cámara de Comercio)
- Profesional: COP $500K (demo + discovery + cierre)
- Enterprise: COP $1M+ (consultoría dedicada + viaje a finca)

LTV hipotético (12 meses):
- Semilla: COP $2M (8 meses promedio antes de churn/upgrade)
- Profesional: COP $45M (9 meses, 8% churn)
- Enterprise: COP $97M (12 meses, 3% churn)

LTV:CAC ratio objetivo: 5:1 mínimo. Hoy en hipótesis.
