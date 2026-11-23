# App tour video

Reproducible capture and edit of the "Recorrido por la app" video embedded in
`src/content/guide/empezar/recorrido.mdx`. Output:

- `public/videos/recorrido-app.mp4`: 1920x1080, 30 fps, H.264 `yuv420p`, `+faststart`, AAC stereo, under 12 MB.
- `public/videos/recorrido-app-poster.webp`: 1920x1080 poster (Panel Central).

Everything on screen is the real app, driven by Playwright against a local
stack and logged in as a real administrator account that has been used for at
least a month (every module with data: animals and calves, crops, daily
production, health, supplies and purchases, sales and receipts, payroll and
expenses, work logs, tools and maintenances, team users, saved card). No demo
accounts. Captions, cursor, zooms, crossfades and music are added by these
scripts; no editing by hand.

## Files

| File         | What it does                                                                                                                       |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `record.mjs` | Logs in, warms the offline database, and records each scene with the DevTools screencast plus a timeline of captions and zooms.     |
| `overlay.js` | In-page fake cursor, click ripple and highlight ring, injected into every page the recorder opens.                                 |
| `music.py`   | Synthesizes the original background track (pad, bass, plucked arpeggio, 72 BPM). No third-party audio, no license to track.        |
| `build.mjs`  | Renders title cards and captions, applies eased zooms, fades captions, crossfades scenes, mixes the music and encodes the outputs. |

## Run it

Needs the backend (`terracore-back`) and the app (`terracore-front`, Vite on
`http://localhost:5173` proxying `/api`) running locally, `ffmpeg` on `PATH`
and this repo's dependencies installed (`pnpm install`, Playwright Chromium).

```bash
WORK=$(mktemp -d)
TOUR_EMAIL=... TOUR_PASSWORD=... node scripts/app-tour-video/record.mjs "$WORK"   # about 2 min
python3 scripts/app-tour-video/music.py "$WORK/music-raw.wav" 115
node scripts/app-tour-video/build.mjs "$WORK"                                     # about 6 min, writes public/videos/
```

| Variable                        | Default                 | What it is                                                         |
| ------------------------------- | ----------------------- | ------------------------------------------------------------------ |
| `TOUR_EMAIL`, `TOUR_PASSWORD`   | none (required)         | Administrator account to record. Never commit them.                |
| `TOUR_FACILITY`                 | `Finca El Rancho Alto`  | Sede the video switches to with the header selector.               |
| `TOUR_ANIMAL`                   | `Estrella`              | A Holstein in that sede: the video searches, filters and opens it. |
| `APP_URL`                       | `http://localhost:5173` | Where the app runs.                                                |

The recording switches the operation type to Ganadera and back to Mixta, and
leaves the header on "Todas las sedes" when it ends.

Encoder: `build.mjs` uses two-pass `libx264` when the local `ffmpeg` has it
and falls back to `libopenh264` (Fedora's `ffmpeg-free`) otherwise. Both give
H.264 High profile; the bitrate is computed to land under 11 MB.

Known limit: Chrome caps the screencast at the CSS viewport (1920x1080), so
the 1.15x to 1.35x zooms are Lanczos upscales.

## Script (final cut, about 1:49)

Captions are short, Spanish (Colombia), "tú", exact UI names, white text on
the TerraCore dark green with an orange label. No voice-over; the video reads
on mute.

| Time        | Block                       | On screen                                                                                            | Caption                                                                   |
| ----------- | --------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 0:00 - 0:02 | Intro                       | TerraCore logo, "Recorrido por la app", slow push-in.                                                | (title card)                                                              |
| 0:02 - 0:04 | Cómo te mueves              | Panel Central with a month of data, Todas las sedes.                                                 | Tu Panel Central: el resumen de tu finca                                  |
| 0:04 - 0:12 | Cómo te mueves              | Zoom 1.3x on the sidebar; ring over General, Operación, Recursos and Gestión.                        | Los módulos se agrupan en el menú lateral                                 |
| 0:12 - 0:17 | Cómo te mueves              | Click Menú: the sidebar collapses to icons and expands again.                                        | Colapsa o expande el menú para ganar espacio                              |
| 0:17 - 0:22 | Cómo te mueves              | Zoom on the sidebar footer: profile, then the Cerrar sesión button.                                  | Abre tu perfil o cierra sesión al pie del menú                            |
| 0:21 - 0:29 | Cómo te mueves (celular)    | 390x844 phone: bottom bar highlighted (Inicio, daily modules, Más), tap Más, the sheet opens.        | En el celular, el menú va abajo / Inicio, tus módulos diarios y Más / Más abre el resto de módulos, tu perfil y Cerrar sesión |
| 0:29 - 0:34 | Herramientas del encabezado | Zoom 1.3x on the header; open the sede selector and pick a sede.                                     | Elige ver todas tus sedes o solo una                                      |
| 0:34 - 0:37 | Herramientas del encabezado | Hover the sync indicator.                                                                            | Funciona incluso sin señal                                                |
| 0:37 - 0:44 | Herramientas del encabezado | Ctrl+K opens the search, types "Herramientas", Enter jumps to the module.                            | Búsqueda rápida: Ctrl + K o ⌘ K / Salta directo a cualquier módulo        |
| 0:44 - 0:47 | Herramientas del encabezado | Open the bell, then close it.                                                                        | Tus avisos, en la campana                                                 |
| 0:47 - 0:51 | Herramientas del encabezado | Ring on Documentación, then on the ? tour button.                                                    | Documentación y tour guiado, siempre a la mano                            |
| 0:51 - 0:55 | Herramientas del encabezado | Zoom on the floating WhatsApp button.                                                                | ¿Dudas? Escríbenos por WhatsApp                                           |
| 0:55 - 1:01 | Se adapta a tu finca        | Sidebar to Suscripción, smooth scroll to Tipo de operación.                                          | Se adapta a tu finca                                                      |
| 1:01 - 1:07 | Se adapta a tu finca        | Zoom on the three buttons; hover Ganadera, Agrícola, Mixta.                                          | Elige el tipo de operación: Ganadera, Agrícola o Mixta                    |
| 1:07 - 1:12 | Se adapta a tu finca        | Click Ganadera: Cultivos leaves the menu (ring on Operación).                                        | Muestra solo los módulos que usa tu finca, sin borrar datos               |
| 1:12 - 1:16 | Se adapta a tu finca        | Back to Mixta, ring on Gestión.                                                                      | El menú también se adapta a tu rol: Administrador, Operario o Colaborador |
| 1:15 - 1:22 | Patrón de uso diario        | Sidebar to Animales.                                                                                 | Todas las tablas funcionan igual                                          |
| 1:22 - 1:28 | Patrón de uso diario        | Zoom on the table search, type "Holstein", clear it.                                                 | Busca mientras escribes                                                   |
| 1:28 - 1:34 | Patrón de uso diario        | Open the Raza filter, tick Holstein, tap Listo.                                                      | Filtra por columna y toca Listo                                           |
| 1:34 - 1:40 | Patrón de uso diario        | Click the animal: its detail opens, then Escape.                                                     | Toca una fila para abrir su ficha                                         |
| 1:40 - 1:46 | Patrón de uso diario        | Agregar animal opens the Nuevo animal form; Cancelar closes it.                                      | Crea registros desde el botón del módulo                                  |
| 1:46 - 1:49 | Cierre                      | TerraCore logo, "Empieza a explorar tu finca en TerraCore", docs.terracoreapp.co.                    | (title card)                                                              |

Crossfades of 0.35 s between scenes. Music: original ambient track,
integrated loudness about -22 LUFS (mean volume about -23 dB), 1.5 s fade-in
and 2.5 s fade-out.
