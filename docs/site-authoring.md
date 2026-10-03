# Guía de redacción de la guía para clientes (plan Semilla)

Reglas para escribir y mantener las páginas de `src/content/guide/` del sitio docs.terracoreapp.co.

Cada página es un archivo `src/content/guide/<grupo>/<slug>.mdx` con frontmatter (`title`, `summary`, `icon`).
`summary` es una sola frase. `icon` es un nombre de Lucide. Para agregar o quitar una página hay que
tocar también `GROUPS` en `src/utils/constants.ts` (la navegación y el orden de lectura salen de ahí).

## Quién lee esto y cómo hablarle

- Cliente final del plan Semilla: dueño, administrador u operario de una finca en Colombia. No es técnico.
- Solo nivel de producto: qué ve, qué toca, qué pasa. NADA técnico: nada de endpoints, tokens, JWT,
  bases de datos, IndexedDB, Celery, Wompi como API, 403/400, nombres de código, rutas de archivos, ramas ni
  commits. (Puedes decir "se cobra con tarjeta a través de Wompi" porque el cliente ve ese nombre, pero no más.)
- Tono: cercano, claro y directo, calmado y práctico. Trata de **tú** (nunca usted). Sin signos de exclamación,
  sin "¡Ups!", sin emojis. Frases cortas. Explica el "para qué" antes del "cómo".
- Sentence case en títulos y botones. Números en formato es-CO (18.420, 1.500,5, $ 189.000) con espacio antes de la
  unidad (412 kg, 12 L). Fechas largas ("3 de octubre de 2026").
- NUNCA uses la raya larga (em dash, U+2014) ni emojis. Usa coma, dos puntos, punto o paréntesis.
- Los textos que la app muestra (botones, pestañas, mensajes, nombres de campos) van EXACTOS y en **negrita**
  o entre comillas, tal como los vea el cliente (sácalos de los anexos del audit). No inventes textos de la app.
- Documenta el comportamiento ESPERADO. Si el audit marca algo como bug, error probable o "[A CONFIRMAR EN
  NAVEGADOR]", NO lo documentes como funcionalidad ni lo menciones; describe lo que debería pasar. Si algo es
  "[NO VERIFICADO]", dilo con prudencia solo si el cliente necesita saberlo.
- Solo plan Semilla. NUNCA menciones Enterprise. Profesional solo aparece cuando hace falta explicar un límite
  ("Disponible en el plan Profesional") y con enlace a `/referencia/no-incluye-semilla/`.
- Decisiones de la dueña del producto que mandan sobre el audit:
  - Semilla NO exporta CSV (ni habrá botón de exportar en Semilla). Dilo solo donde importe y enlaza a
    `/referencia/no-incluye-semilla/`.
  - Salud animal SÍ genera recordatorios automáticos: cuando el usuario registra la fecha de la próxima dosis, la
    vacuna aparece en Alertas y en el calendario (alertas de vencidas y próximas a 30 días). La app NO programa el
    refuerzo por ti ni cambia el estado de salud del animal.
  - Importar: hoy solo CSV (se está trabajando Excel; no prometas Excel).
  - Implementación en 24 horas es una promesa comercial vigente de Semilla; no la contradigas.
  - Todo funciona sin conexión en los módulos de Semilla (Animales, Cultivos, Insumos, Producción, Salud animal,
    Sedes, Panel y Finanzas). Registrarse, ingresar, ingresar con Google, cambiar contraseña, recuperar contraseña
    y activar licencia SÍ necesitan internet. Revisa el anexo 05 para los matices.
- Cifras: usa SOLO las del audit (prueba 14 días sin tarjeta, 5 usuarios, 1 sede, roles Admin y Operario,
  COP 2.500.000 al mes, cobro cada 30 días, cancelación con 30 días de aviso). Si dudas de una cifra, no la pongas.
- Ten cuidado con los nombres de los módulos como aparecen en la app: Panel, Animales, Cultivos, Insumos,
  Producción, Salud animal, Finanzas, Sedes, Usuarios, Suscripción, Notificaciones (Actividad).

## Estructura recomendada de cada página

1. Un párrafo corto (2 a 4 líneas) que diga para qué sirve y cuándo se usa. Va ANTES del primer `##`.
2. Secciones con `##` (se usan en "En esta página"; entre 3 y 8). No uses `#` (el título sale solo del frontmatter).
   Usa `###` para subtemas.
3. Para módulos: Para qué sirve, Qué datos guardas (campos), Paso a paso (crear, editar, borrar), Buscar y filtrar,
   Quién puede hacer qué (Administrador / Operario), Sin conexión, Cómo se conecta con otros módulos,
   Avisos y mensajes que puedes ver, Lo que no hace (si evita confusión), Consejos.
4. Termina con una sección `## Siguientes pasos` con enlaces a 2 o 3 páginas relacionadas (enlaces absolutos con
   barra final, por ejemplo `[Salud animal](/finca/salud-animal/)`).
5. Detalle: el cliente quiere el MAYOR detalle posible. Cubre cada pantalla, cada campo, cada botón, cada regla
   (límites, obligatorios, formatos), cada mensaje que el cliente pueda ver y cada flujo del módulo que aparezca en
   el audit para Semilla. Prefiere ser completo antes que breve, pero claro y sin relleno.

## Componentes disponibles (ya registrados, no necesitas importarlos)

Úsalos solo con estas propiedades. NO inventes componentes, clases, colores ni estilos. Todo lo demás es markdown.

### `<Steps>` y `<Step>`: procedimiento numerado

```mdx
<Steps title="Crear un animal" subtitle="Toma 1 minuto">
  <Step title="Abre Animales">En el menú lateral, toca **Animales**.</Step>
  <Step title="Toca Nuevo animal">
    Se abre un formulario. Completa al menos el **Código** y el **Tipo**.
  </Step>
</Steps>
```
`title` y `subtitle` de `Steps` son opcionales. El cuerpo de `Step` admite párrafos, listas y negritas.

REGLA MDX IMPORTANTE: si el cuerpo de un componente tiene más de una línea, una lista o varios párrafos, pon la
etiqueta de apertura y la de cierre en su propia línea, SIN sangría (columna 0; una etiqueta indentada después de una lista se interpreta como parte de la lista y rompe el build), y deja una línea en blanco antes y después del contenido
(si no, el build falla con "Expected a closing tag"). Ejemplo:

```mdx
<Step title="Completa el formulario">

Escribe el **Código** y elige el **Tipo**.

- El código no se puede repetir.
- La fecha no puede ser futura.

</Step>
```
Para cuerpos de una sola línea de texto puedes dejar todo en una línea, como en el primer ejemplo. Lo mismo
aplica a `Field`, `Notice` y `Card`.

### `<Fields>` y `<Field>`: referencia de campos o ajustes

```mdx
<Fields title="Datos del animal" subtitle="Lo que puedes guardar">
  <Field name="Código" tag="Obligatorio">Identifica al animal. No se repite. Máximo 50 caracteres.</Field>
  <Field name="Nombre" tag="Opcional">El nombre con el que lo conoces.</Field>
  <Field name="Fecha de registro" tag="Automático">La pone TerraCore sola.</Field>
</Fields>
```
`tag` solo acepta: `Obligatorio`, `Opcional`, `Automático` (o se omite).

REGLA DE CAMPOS (decisión de la dueña): los campos OBLIGATORIOS (y los Automáticos importantes) llevan descripción
completa con EJEMPLOS concretos. Los campos OPCIONALES solo se nombran, sin descripción: agrúpalos en un único
`<Field name="Campos opcionales" tag="Opcional">` cuyo cuerpo es solo la lista de nombres separados por coma.
Ejemplo:

```mdx
<Field name="Campos opcionales" tag="Opcional">Nombre, Raza, Fecha de nacimiento, Peso, Ubicación, Precio de adquisición, Sede, Nota.</Field>
```
Además, el cliente pidió MÁS descripción en general: explica el para qué y el contexto de cada pantalla, paso
y regla, con ejemplos de la vida de la finca.

### `<Notice>`: avisos dentro del texto

```mdx
<Notice tone="warning">Si superas el límite de usuarios, la app te lo avisa antes de guardar.</Notice>
```
`tone`: `brand` (dato útil), `info`, `success` (confirmación), `warning` (cuidado), `error` (riesgo, pérdida de
datos). Contenido: una o dos frases (admite listas cortas y enlaces). Máximo 2 o 3 por página.

### `<Shot>`: marcador de captura de pantalla (la dueña las agregará después)

```mdx
<Shot title="Lista de animales" hint="Pantalla Animales con tres tarjetas de resumen, filtros por estado de salud y la tabla con al menos 5 animales." />
```
Pon uno por cada pantalla importante (lista, formulario, detalle, ventana, aviso). `title` = nombre de la pantalla;
`hint` = qué debe mostrar exactamente la captura. No pongas imágenes reales ni rutas de imagen.

### `<Cards>` y `<Card>`: tarjetas de resumen o de enlace

```mdx
<Cards cols={3}>
  <Card title="Administrador" icon="shield-check">Control total de la cuenta.</Card>
  <Card title="Ver Animales" icon="paw-print" href="/finca/animales/">Registra y controla tu ganado.</Card>
</Cards>
```
`cols` = 2 o 3. `icon` es un nombre de Lucide (sin prefijo). `href` es opcional (la tarjeta se vuelve clicable).
`tone="accent"` resalta una tarjeta (úsalo como máximo una vez por grupo).

### `<Badge>`: etiqueta corta (por ejemplo dentro de tablas)

```mdx
<Badge tone="success">Sí</Badge> <Badge tone="neutral" dot={false}>No</Badge>
```
`tone`: `neutral`, `brand`, `success`, `warning`, `error`, `info`. `dot={false}` quita el punto. `size="sm"` la achica.

### Markdown nativo
Tablas markdown (se ven como la tabla del sistema de diseño), listas, **negrita**, `código` (solo para códigos de
registro como `BOV-001`), enlaces y `---`. No uses citas (`>`), ni HTML crudo, ni bloques de código largos.
Las tablas son buenas para: quién puede hacer qué, límites, estados, equivalencias.

## Iconos
Solo Lucide (en `icon` del frontmatter y de `Card`). Nombres válidos de Lucide en minúscula con guiones, por
ejemplo `paw-print`, `syringe`, `package`. Si el build falla por un icono, cámbialo por otro de Lucide.

## Cómo verificar tu trabajo
Desde la raíz del repo:
- `pnpm run build` debe terminar sin errores.
- `pnpm exec prettier --check "src/content/**/*.mdx"` (si falla, `pnpm exec prettier --write` sobre tus archivos).
- No hay rayas largas: `grep -rn "—" src/content/guide/<tu-grupo>` debe salir vacío.
