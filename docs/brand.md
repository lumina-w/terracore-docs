# TerraCore - Marca

> Última actualización: 2026-10-03
> Documento vivo, sin fecha en el nombre. La fecha de modificación va en esta cabecera.
> Contrastado con el audit de producto del plan Semilla (2026-10-02), hecho sobre la rama `stg` (back `64c2956`, front `14f4a59`, page `90e810f`). Donde este documento contradecía al audit, manda el audit. La landing se corrige en paralelo en `terracore-page` y no se toca desde aquí.
> Fuentes: `product-2026-10-03.md` (manda sobre funcionalidades disponibles), `business-model-jul-16.md` (solo oferta comercial), `design-2026-09-23.md`, `context-2026-10-03.md`, `data-model-2026-10-03.md`, `README.md`, y las decisiones editoriales del 2026-09-29.
> Regla: solo se documenta lo respaldado por el proyecto o por una decisión editorial fechada. Lo que no puede determinarse queda como [PENDIENTE].

## Reglas editoriales vigentes (decisión 2026-09-29)

1. `product` manda sobre las funcionalidades realmente disponibles. `business-model` define oferta comercial, pero no se usa para afirmar que una funcionalidad existe si `product` no la documenta como disponible.
2. Ante un conflicto entre documentos no se publica el claim hasta resolverlo. No se elige la versión más conveniente comercialmente.
3. Solo el plan Semilla está disponible para trial. Decisión de la dueña (2026-10-03): a clientes solo se ofrecen Semilla y Profesional; Enterprise se oculta al cliente y no se presenta como disponible. Esto reemplaza la nota del 2026-09-29 según la cual Profesional estaba en desarrollo.
4. Una funcionalidad no desarrollada nunca se comunica como disponible. Puede mencionarse como futura solo si está explícitamente autorizada para comunicación pública. Hoy no hay ninguna autorizada.
5. La cifra "-42%" es un claim no autorizado para cualquier contenido, comercial o de marca, mientras no exista metodología, fuente y evidencia verificable.
6. Información interna, privada por defecto: CAC, LTV, churn, MRR, metas comerciales internas, rentabilidad interna, proyecciones financieras y métricas internas equivalentes. No se usa en contenido público sin autorización explícita posterior.
7. No se inventan comparaciones con competidores.

## Audiencia

Documentado:

- Empresas y fincas medianas del sector agropecuario colombiano (`product`).
- Operación mixta ganadera + agrícola, equipo administrativo de 2 a 10 personas con cuenta (`product`, fechado 2026-07-16, "pendiente de revisión").
- Segmento disponible hoy: el del plan Semilla, una operación pequeña de 2 a 3 personas que quiere probar antes de invertir y "escapar de Excel/WhatsApp" (`business-model`). Semilla admite hasta 5 usuarios y 1 sede activa (`product`).
- Segmento de Profesional (operación mixta compleja, equipo de 5 a 10): plan que se ofrece al cliente desde la decisión del 2026-10-03, sin trial y sin flujo de compra en la app (licencia o consola); se comunica solo lo que `product` documenta. Enterprise (empresa multiubicación): no se ofrece al cliente; el contenido no se dirige a ese segmento.
- La operación se clasifica por tipo: ganadera, agrícola o mixta (`Tenant.operation_type`).
- Foco geográfico: Urabá (`product`). La expansión a Antioquia y Cundinamarca es plan interno y no se comunica como hecho.

Audiencias de marca:

- TerraCore: comprador y usuario del producto (problema del cliente).
- wavival: audiencia interesada en el proceso de construcción, decisiones técnicas y aprendizajes (ver "Relación con Lúmina W y wavival").

Comprador (decisión 2026-09-29): dueño, gerente o administrador responsable de la operación.

[PENDIENTE] Perfil de quien usa la app a diario.
[PENDIENTE] Perfil de la audiencia de wavival.
[PENDIENTE] Revisión del cliente objetivo: `product` lo conserva del 2026-07-16 sin re-verificar.

## Posicionamiento

Documentado:

- Definición: "Plataforma B2B SaaS de gestión agroindustrial de Lúmina W S.A.S. para empresas y fincas medianas del sector agropecuario colombiano" (`product`).
- Lo que reemplaza: Excel, cuadernos y WhatsApp, con un sistema centralizado de inventario (animales, insumos, herramientas), cultivos, producción, salud animal, sedes y finanzas (`product`). Al comunicar hoy, se habla solo de los módulos disponibles en Semilla (ver `commercial.md`).
- TerraCore tiene voz comercial propia, orientada al problema del cliente y al producto (decisión 2026-09-29).

Declaración de posicionamiento (decisión 2026-09-29): software de gestión agroindustrial que centraliza la operación y la trazabilidad de empresas y fincas agropecuarias, y reemplaza la fragmentación entre Excel, cuadernos, WhatsApp y conocimiento disperso.

[ALERTA] "Trazabilidad" no aparece como funcionalidad en `product`. Se usa en el posicionamiento por decisión, pero no se afirma como funcionalidad específica hasta que `product` la documente.

[PENDIENTE] Propuesta de valor. `product` no tiene esa sección.
[PENDIENTE] Slogan o tagline.

No se documentan competidores ni comparaciones. No se crean.

## Voz y tono

Documentado:

- TerraCore: voz comercial propia, orientada al problema del cliente y al producto. No es la voz personal del fundador (decisión 2026-09-29).
- Voz de TerraCore (decisión 2026-09-29): profesional, experta, clara y cercana.
- Tratamiento: "usted" en toda la comunicación comercial de TerraCore (decisión 2026-09-29).
- wavival: perspectiva personal y técnica de Valentina (decisión 2026-09-29).
- No duplicar literalmente el mismo contenido entre TerraCore y wavival (decisión 2026-09-29).
- Los textos visibles de la landing no llevan guion largo (U+2014) (`design`).
- Las URLs de la UI van en español; `/reset-password` es la única excepción (`design`).
- Afirmaciones de impacto: "honesto, defendible, genera confianza sin fanfarronería" (criterio de `business-model`, decisión del 16 de julio de 2026). Hoy además rige la regla 5 (sin "-42%").
- Idioma de la app y la landing: español. La API va en inglés (`context`).

[PENDIENTE] Descripción de la voz de wavival y su tratamiento al lector.
[PENDIENTE] Diferencias de tono entre app, landing, correo y redes.
[PENDIENTE] Uso de emojis, mayúsculas, signos y otras reglas de redacción.
[PENDIENTE] Si existe versión en inglés. El campo `locale` de los leads está en null "por ahora" (`data-model`).

## Pilares de contenido

Documentado por decisión 2026-09-29.

TerraCore, en este orden de recorrido:

1. Problemas operativos reales.
2. Educación y gestión.
3. Demostraciones del producto.
4. Funcionalidades verificadas (solo las que `product` documenta como disponibles).
5. Casos de uso.
6. Contenido comercial hacia trial o demo.

Reglas: nada de roadmap salvo autorización pública explícita. No hay casos de cliente ni testimonios documentados, por lo que un caso de uso no se presenta como caso de cliente real.

wavival, a nivel de enfoque (no son pilares cerrados): proceso de construcción, decisiones técnicas, aprendizajes y build in public relacionados con TerraCore.

[PENDIENTE] Definición de "demo": qué incluye, quién la da y cómo se agenda (solo el trial está documentado como disponible).
[PENDIENTE] Pilares concretos de wavival sobre TerraCore.
[PENDIENTE] Frecuencia y canales de cada marca.

## Temas permitidos y restringidos

Permitidos:

- TerraCore: el problema del cliente (registro en Excel, cuadernos y WhatsApp) y las funcionalidades que `product` documenta como disponibles en Semilla.
- wavival: proceso de construcción, decisiones técnicas, aprendizajes y build in public de TerraCore.
- Roadmap: ninguna funcionalidad está autorizada hoy. Una futura se menciona solo tras autorización pública explícita.

Restringidos:

- No comunicar Enterprise como plan disponible o contratable (se oculta al cliente) ni Profesional con trial. Profesional se comunica solo con lo que `product` documenta.
- No prometer lo que el audit del 2026-10-02 desmiente: importar "desde Excel", copia de seguridad automática cada noche, exportación completa y borrado a los 90 días, soporte con tiempos por plan, facturación anual o electrónica, "siempre accesible 24/7", "agenda el refuerzo" de vacunas. La lista completa está en `commercial.md`, "No autorizados".
- No decir que Cultivos, Finanzas, Sedes o el Panel requieren conexión: funcionan sin conexión (audit). Tampoco que "lo único que necesita internet es pagar con tarjeta": ingreso, registro, cambio de contraseña y licencia también la necesitan.
- No decir que Semilla exporta datos: Semilla no exporta (decisión 2026-10-03).
- No comunicar como disponible nada que `product` no documente como disponible (`business-model` no basta).
- No usar "-42%".
- No presentar un caso de uso como caso de cliente real ni inventar testimonios.
- No usar información interna: CAC, LTV, churn, MRR, metas comerciales, rentabilidad, proyecciones y métricas equivalentes. Vale también para wavival y el build in public.
- No prometer SLA formal 99.9% (descartado en `business-model`).
- No prometer API para ERP o contabilidad, integración DIAN/NIIF, reportes a medida, facturación electrónica completa, forecasting, multi-moneda ni reportes PDF automatizados: futuro o fuera de alcance del MVP (`roadmap`).
- No decir que los planes o funciones pagas están terminados si el estado real es "en desarrollo" (por ejemplo Finanzas más allá de lo que documenta `product`).
- Contradicciones abiertas entre documentos no se convierten en claims (ver `commercial.md`, "Contradicciones abiertas").
- `business-model` es un documento protegido; el sync nunca lo edita (`README`).

[PENDIENTE] Qué información técnica, de infraestructura y de seguridad se puede publicar en build in public (por ejemplo host del servidor, estado de secrets, hallazgos de seguridad). Los docs del proyecto contienen ese tipo de datos y no están clasificados.
[PENDIENTE] Lista de temas prohibidos generales (política, competidores nombrados, etc.).
[PENDIENTE] Reglas para mencionar clientes o pilotos por nombre.

## Vocabulario

Términos oficiales, tal como aparecen en la UI y en `product`:

| Concepto | Término |
|---|---|
| Producto | TerraCore |
| Planes | Semilla y Profesional (se ofrecen al cliente); Enterprise existe en el código pero no se ofrece ni se nombra al cliente. Solo Semilla tiene trial |
| Tipos de operación | Ganadera, Agrícola, Mixta |
| Rol `admin` | Administrador |
| Rol `operator` | Operario |
| Rol `readonly` | Colaborador (no disponible en Semilla) |
| Módulos de Semilla | Dashboard, Animales, Cultivos, Insumos, Producción, Salud Animal, Finanzas (Resumen + Histórico), Sedes, Usuarios, Suscripción |
| Sede | Sede en UI, `Facility` en código |
| Acceso por sede | "acceso de un usuario a una sede", no "rol distinto por sede" (decisión del 26 de julio de 2026) |
| Prueba gratuita | Trial de 14 días sin tarjeta |
| Cancelación | 30 días de aviso |

Notas:

- Se usa "Colaborador", no "Readonly" (UI y `product`).
- Se usa "Finanzas" con sus pestañas; no "Finanzas Básica" ni "Finanzas Avanzada" (`business-model`).

[PENDIENTE] Palabras que la marca usa siempre y palabras que evita.
[PENDIENTE] Términos agrícolas o ganaderos que el público objetivo usa y que la marca debe adoptar.
[PENDIENTE] Forma oficial de nombrar los planes en material comercial ("Plan Semilla" o "Semilla").
[PENDIENTE] Glosario de siglas para el cliente.

## Identidad visual

Fuente: `design-2026-09-23.md`. Verde profundo como primario y ámbar como acento sobre neutros cálidos. App y landing comparten paleta y tipografía.

### Color de marca

| Token | Hex | Uso |
|---|---|---|
| `--tc-green-700` / `--color-primary` | `#1B4332` | Primario |
| `--tc-green-600` | `#285A44` | Hover primario |
| `--tc-green-800` | `#0F3D2A` | Active primario, texto principal |
| `--tc-green-900` | `#0D2A1F` | Sidebar |
| `--tc-amber-600` / `--color-accent` | `#D97706` | Acento, links |
| `--tc-amber-700` | `#B36110` | Hover acento |
| `--tc-amber-800` | `#92500B` | Active acento |

Escalas completas: verde `--tc-green-50` (`#EEF5F1`) a `--tc-green-950` (`#061812`); ámbar `--tc-amber-50` (`#FEF6E8`) a `--tc-amber-900` (`#6B3705`).

### Neutros y superficies

| Token | Hex |
|---|---|
| `--color-bg` | `#F9F7F4` |
| `--color-surface` | `#FFFFFF` |
| `--color-surface-sunken` | `#F4F2EE` |
| `--color-text` | `#0F3D2A` |
| `--color-text-secondary` | `#5A615C` |
| `--color-text-muted` | `#7A8079` |
| `--color-border` / `--color-border-strong` | `#E5E7E1` / `#CFD2CC` |
| `--color-ring` | `rgba(27, 67, 50, 0.22)` |

### Estados

| Estado | Base | Fondo | Borde | Texto |
|---|---|---|---|---|
| Success | `#4CAF50` | `#E8F5E9` | `#A5D6A7` | `#1B5E20` |
| Warning | `#FFC107` | `#FFF8E1` | `#FFE082` | `#7A4F01` |
| Error | `#F44336` | `#FFEBEE` | `#EF9A9A` | `#7F1D1D` |
| Info | `#2196F3` | `#E3F2FD` | `#90CAF9` | `#0D47A1` |

### Tipografía

| Rol | Fuente |
|---|---|
| Texto | Inter |
| Display | Poppins |
| Código | JetBrains Mono |

Escala de 11 px (`2xs`) a 56 px (`display`). La landing sirve las fuentes self-hosted desde `/fonts`.

### Tokens adicionales (landing)

Radios de 4 a 20 px más `pill`; sombras teñidas `rgba(13,42,31,...)`; easing `standard` y `emphasized`; duraciones 120 / 180 / 280 ms; ancho máximo 1280 px.

### Componentes

- App: atomic design con Tailwind 4, `class-variance-authority`, íconos `lucide-react`, gráficos `recharts`.
- Landing: atomic design en Astro, JS vanilla, Tailwind 3.4.
- Con sede activa, cada pantalla muestra `ScopeBadge`.

### Inconsistencias visuales conocidas (`design`)

- Texto muted en landing: `#5F655E` en `globals.css` frente a `#7A8079` en `tailwind.config.mjs`.
- Error en landing: definido solo en CSS, no en Tailwind.
- Tailwind: app en v4, landing en v3.4.

[PENDIENTE] Logo (archivos, versiones, área de respeto, tamaños mínimos, usos incorrectos).
[PENDIENTE] Identidad visual de wavival y su diferencia con la de TerraCore.
[PENDIENTE] Estilo de fotografía e ilustración.
[PENDIENTE] Plantillas de piezas (presentaciones, redes, correo).

## Relación con Lúmina W y wavival

Arquitectura de marca (decisión 2026-09-29):

- TerraCore es un producto propio de Lúmina W.
- Lúmina W funciona como la empresa detrás del producto (Lúmina W S.A.S., `product`).
- wavival representa la perspectiva personal y técnica de Valentina.
- Valentina Ramírez es la fundadora y desarrolladora detrás de TerraCore.

Documentado en el proyecto:

- La organización de GitHub es `lumina-w`; los docs de la organización viven en `lumina-w/luminaw-docs` (`README`).
- El correo comercial de Lúmina W es `contact@luminaw.co` (`business-model`).
- Otros productos de la organización aparecen solo como repos: `okroot-back`, `okroot-front`, `okroot-page`, `luminaw-page`, `blog-w` (`context`).
- Los leads de TerraCore, OKroot y Lúmina W comparten una tabla (`public.leads`, campo `product`) (`data-model`).
- TerraCore tiene dominio propio: `terracoreapp.co`.

Reparto de roles entre marcas (decisión 2026-09-29):

| Marca | Qué comunica | Qué no hace |
|---|---|---|
| TerraCore | Problema del cliente y producto, con voz comercial propia | No adopta la voz personal del fundador |
| wavival | Proceso de construcción, decisiones técnicas, aprendizajes, build in public sobre TerraCore | No duplica literalmente el contenido de TerraCore; no usa información interna privada |
| Lúmina W | Empresa detrás del producto | [PENDIENTE] |

[PENDIENTE] Dónde y cómo aparece "Lúmina W" en la landing, la app, correos y facturas.
[PENDIENTE] Datos legales visibles (razón social completa, NIT).
[PENDIENTE] Si el nombre completo de Valentina Ramírez aparece en material comercial de TerraCore.
[PENDIENTE] Relación de TerraCore con OKroot en la comunicación.
[PENDIENTE] Mecánica para evitar duplicación literal (por ejemplo, quién adapta el contenido y en qué orden).
