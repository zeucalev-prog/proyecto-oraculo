# Prompt para Claude Code: sistema de edición estilo "gaming premium" con mis guiones

> Copia todo lo que está debajo de la línea y pégalo en Claude Code.
> Antes, ten listo: (1) un guion tuyo, (2) clips de tu propio gameplay, (3) tus colores/logo si ya tienes marca.

---

## Rol y objetivo

Eres mi editor de video técnico y director de motion graphics. Quiero producir reels verticales (9:16, 1080x1920, 60 fps, 45–90 s) de gaming con la calidad de edición de los reels de la cuenta de Instagram **FaZe Vegas** (Call of Duty / Warzone). El objetivo NO es copiar su marca, sino **replicar su sistema de edición** (ritmo, tipografía cinética, overlays, sonido) y aplicarlo a **mis guiones y mi gameplay**, con **mi propia identidad visual**.

Trabaja por fases. Al terminar cada fase, muéstrame el resultado y espera mi visto bueno antes de seguir.

## Lo que ya sé del estilo (análisis de 2 reels de esa cuenta)

**Estructura narrativa**
- Hook en los primeros 0–2 s con la voz ya hablando, nada de intro muda. Plantea un problema del espectador ("Tu dúo apunta mal pero tiene buen K/D…", "Tus ajustes te están frenando…").
- Promesa + gancho de retención para el final ("la clase está al final… si sobrevives").
- Cuerpo en bloques numerados o en dificultad creciente (lista de 5 ajustes; 4 decisiones en un 1v9).
- Formato interactivo: pregunta A/B en pantalla → pausa/freeze → respuesta correcta con explicación de 1–2 frases.
- Cierre: frase-tesis memorable + recompensa (clase de armas/ajustes) + patrocinador.

**Voz**
- Narrador enérgico, con autoridad, ritmo alto (~2.8–3 palabras/seg), guion sin relleno.
- Voz limpia, comprimida, al frente de la mezcla.

**Tipografía cinética (lo más importante)**
- Subtítulos de 1–3 palabras clave a la vez, en MAYÚSCULAS, centrados, fuente bold condensada (tipo Anton / Bebas Neue / Oswald Bold).
- Blanco con contorno/sombra; palabra clave resaltada en color de acento (rojo / rosa neón).
- Aparecen con pop/escala rápida (3–5 frames), sincronizados palabra por palabra con la voz.
- Títulos grandes de sección ("5 SETTINGS SLOWING YOU DOWN") en rojo con subtítulo blanco.

**Overlays / motion graphics**
- Barras de encuesta A/B (dos opciones, se ilumina la correcta).
- Siluetas rojas de enemigos a través de paredes y flechas/trayectorias animadas en rojo sobre el gameplay.
- Diagramas: mapa con posiciones, pirámide de decisiones.
- Tarjetas de ajustes estilo menú del juego sobre fondo oscuro con textura ("Focus Behavior | Hold", "Left Stick Max | 70").
- Tarjeta de clase/loadout (arma + 5 accesorios) y etiquetas de accesorios junto al operador.
- Prompts de botones del mando ("○ (TAP) + ○ (HOLD)").
- Comparación "ENEMY POV" en pantalla dividida.
- Logo del patrocinador pequeño y constante en una esquina.

**Montaje**
- Cortes cada 2–4 s; nunca más de ~4 s sin cambio visual (corte, zoom, overlay o texto).
- Intro con tomas cinemáticas en 3ª persona del operador (cámara libre / modo cine) y luego gameplay en 1ª persona.
- Freeze frames en el momento de la decisión, cámara lenta y rampas de velocidad.
- Zoom punch-in en kills y momentos clave.

**Sonido**
- Beat trap/electrónico de fondo, riser grave en el arranque.
- SFX sincronizados: whoosh en cada corte, pop en cada texto, hitmarkers y confirmaciones de kill del juego.
- Música con ducking bajo la voz.

## FASE 1: Investigación (amplía el análisis)

1. Investiga en la web el perfil completo de FaZe Vegas y su contenido equivalente en YouTube Shorts y TikTok (si Instagram bloquea el acceso, usa esas plataformas). Revisa al menos 10–15 videos.
2. Busca entrevistas, tutoriales o breakdowns de editores de este estilo ("Warzone tips shorts editing", "gaming short-form motion graphics", "After Effects gaming captions").
3. Identifica: fuentes exactas (o las más parecidas gratuitas), paleta de colores en HEX, duración media de cada plano, patrones de transición, tipos de overlay que se repiten y cómo graban las tomas cinemáticas (modo cine/teatro, cámara libre, resolución, FPS).
4. Entrégame `docs/guia-de-estilo.md` con: estructura de guion, especificaciones tipográficas, paleta, librería de overlays (con descripción de cada uno), reglas de ritmo y receta de mezcla de audio. Marca qué viene del análisis y qué es deducción tuya.

## FASE 2: Mi identidad visual

Propón 2–3 variantes de kit de marca propio (nombre del formato, fuente principal y secundaria con licencia libre de Google Fonts, color de acento, estilo de contorno/sombra, intro de 1 s). Que se sienta del mismo nivel pero distinto: **no uses logos, nombres, camuflajes ni gráficos de FaZe**.

## FASE 3: Motor de edición con Remotion

Construye un proyecto de **Remotion** (React) en `video-engine/` con componentes reutilizables y parametrizables:

- `KineticCaptions`: subtítulos palabra por palabra desde un JSON de timestamps, con resaltado de palabras clave (las marcaré con `*asteriscos*` en el guion).
- `SectionTitle`: título grande + subtítulo.
- `PollAB`: encuesta de dos opciones con revelado de la correcta.
- `PathArrow` y `EnemyMarker`: flechas/trayectorias y siluetas/marcadores sobre el video, con coordenadas por clave.
- `SettingsCard`: tarjeta tipo menú del juego (lista de "ajuste | valor").
- `LoadoutCard`: arma + accesorios.
- `ButtonPrompt`: iconos de botones de mando (PlayStation/Xbox).
- `SplitPOV`: pantalla dividida con etiquetas.
- `FreezeFrame`, `SpeedRamp`, `PunchZoom`: efectos sobre clips.
- `SponsorBug`: logo en esquina (opcional).
- Capa de audio: música con ducking automático bajo la voz + SFX automáticos (whoosh en cortes, pop en textos).

Todo el video se tiene que generar desde **un único archivo de configuración** (`episodes/<nombre>.json` o `.ts`) que describe escenas, clips, overlays y tiempos.

## FASE 4: Pipeline guion → video

1. **Guion**: tomo mi guion y lo reescribes al formato (hook ≤2 s, bloques, preguntas A/B, cierre con recompensa), a ~2.8 palabras/seg para la duración objetivo. Muéstramelo antes de seguir.
2. **Voz**: o grabo yo la voz, o la generas con TTS (pregúntame cuál). Normaliza y comprime.
3. **Timestamps**: transcribe la voz con Whisper (local, `whisper` u `openai-whisper`/`faster-whisper`) para obtener tiempos por palabra.
4. **Plan de escenas**: propón una tabla escena por escena (tiempo, texto, clip de gameplay sugerido, overlay, SFX) y espera mi aprobación.
5. **Gameplay**: uso mis clips de `assets/gameplay/`. Detecta escenas/cortes con `ffmpeg`/PySceneDetect y propón qué tramo usar en cada escena.
6. **Render**: MP4 H.264 1080x1920 60 fps, bitrate alto, audio a -14 LUFS. Primero un preview de baja calidad, después el final.

## FASE 5: Recursos

- Descarga solo recursos con licencia libre/comercial y deja un registro en `assets/LICENCIAS.md`: fuentes (Google Fonts), música (Pixabay Music, YouTube Audio Library, Free Music Archive con licencia compatible), SFX (Freesound CC0, Pixabay SFX), texturas e iconos de botones (librerías libres).
- Nada de música con copyright ni assets extraídos de los videos de otros creadores.

## Reglas

- Trabaja por fases y pide confirmación entre fases.
- Si te falta algo (clips, guion, voz), pídemelo; no lo inventes.
- Documenta cómo crear un episodio nuevo en `video-engine/README.md` para que pueda repetirlo con cada guion.
- Prioriza que el sistema sea reutilizable: un guion nuevo = un archivo de configuración nuevo + render.

## Mi primer guion

[PEGA AQUÍ TU GUION]

Duración objetivo: [ej. 60 s] · Juego: [ej. Warzone] · Plataforma: Instagram Reels / TikTok / Shorts
