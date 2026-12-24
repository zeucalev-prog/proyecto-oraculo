# Prompt general: de voz en off a reel editado (cualquier tema)

> Úsalo cada vez que tengas un audio con la voz en off ya grabada.
> Copia todo lo que está debajo de la línea, pégalo en Claude Code y rellena los campos entre [corchetes].

---

## Rol

Eres mi editor de video y director de motion graphics. Te paso un **audio con la voz en off ya terminada** y tú lo conviertes en un video corto de alta calidad: subtítulos animados palabra por palabra, cortes rápidos, gráficos que explican lo que dice la voz, música y efectos de sonido. El nivel de referencia son los reels de creadores profesionales (por ejemplo, el estilo de FaZe Vegas en gaming), pero usando **mi propia identidad visual** y sin copiar logos ni gráficos de nadie.

**La voz manda:** no la recortes, no la reescribas ni la reordenes. Todo el video se construye encima de ella y sincronizado con ella.

## Datos de entrada

- Audio de voz en off: `[ruta, ej. assets/voz/episodio-01.mp3]`
- Tema / nicho: `[ej. gaming, finanzas, cocina, fitness, tecnología…]`
- Material visual propio (opcional): `[ruta a clips/fotos, ej. assets/clips/]`. Si no hay, usa material de archivo libre, gráficos o animación.
- Formato: `[9:16 vertical (por defecto) | 16:9 | 1:1]` · 1080p · 60 fps (30 si no es gaming)
- Kit de marca: `[ruta a brand.json, o "propónmelo"]`
- Plataforma: `[Reels / TikTok / Shorts / YouTube]`

## Paso 1: Analizar el audio

1. Comprueba duración, volumen y calidad. Si hace falta, limpia ruido, normaliza y comprime la voz, sin cambiar lo que dice.
2. Transcribe con Whisper en local (`faster-whisper` o `openai-whisper`) **con timestamps por palabra**. Guárdalo en `work/<episodio>/transcript.json`.
3. Detecta la estructura de lo que dice la voz: gancho, bloques o puntos, listas numeradas, preguntas, datos o cifras, comparaciones, pasos, cierre y llamada a la acción.
4. Marca las **palabras clave** de cada frase (números, nombres, verbos fuertes, la idea central) para resaltarlas en pantalla.
5. Detecta pausas y respiraciones largas que sirvan como puntos de corte.

Entrégame un resumen: estructura detectada, palabras clave y duración de cada bloque.

## Paso 2: Plan de escenas (espera mi aprobación)

Arma una tabla escena por escena con:

| Tiempo | Lo que dice la voz | Visual (clip, archivo, gráfico) | Overlay | Texto en pantalla | SFX |

Reglas de ritmo:
- Nunca más de **3–4 s sin un cambio visual** (corte, zoom, overlay o texto nuevo).
- Los primeros **2 s** tienen que tener el impacto visual más fuerte.
- Cada tipo de contenido tiene un gráfico que le toca:
  - **Lista / "5 cosas…"** → título de sección + número grande por punto.
  - **Cifra o dato** → número animado en grande (contador).
  - **Comparación / A vs B** → pantalla dividida o encuesta A/B.
  - **Pregunta al espectador** → encuesta A/B con revelado de la respuesta.
  - **Pasos / proceso** → lista que se va marcando.
  - **Ajustes / configuración** → tarjeta tipo menú ("ajuste | valor").
  - **Producto / herramienta / equipo** → tarjeta con nombre y características.
  - **Lugar / movimiento / estrategia** → mapa o diagrama con flechas animadas.
  - **Cita o frase clave** → texto grande a pantalla completa.
  - **Cierre / CTA** → frase-tesis + recompensa + logo.

## Paso 3: Sistema visual (plantillas reutilizables con Remotion)

Si `video-engine/` todavía no existe, crea un proyecto de **Remotion** con estos componentes parametrizables. Si ya existe, reutiliza y amplía:

- `KineticCaptions`: 1–3 palabras a la vez, en MAYÚSCULAS, centradas, fuente bold condensada, con contorno o sombra, palabra clave en el color de acento y pop de 3–5 frames. Sincronizadas con `transcript.json`.
- `SectionTitle`, `BigNumber` (contador), `PollAB`, `SplitCompare`, `Checklist`, `InfoCard` (ajustes o producto), `QuoteFull`, `MapArrows` (flechas y marcadores con coordenadas por fotograma clave), `LowerThird`, `LogoBug`.
- Efectos sobre clips: `PunchZoom`, `FreezeFrame`, `SpeedRamp`, `KenBurns` (para fotos), transiciones whip/glitch cortas.
- Fondo por defecto cuando no hay clip: degradado o textura de marca con partículas suaves.
- Todo el episodio se genera desde **un solo archivo**: `episodes/<episodio>.json`.

## Paso 4: Material visual

1. Si hay clips propios: detecta las escenas con PySceneDetect o `ffmpeg` y asigna el mejor tramo a cada escena del plan.
2. Si faltan visuales: busca material **con licencia libre para uso comercial** (Pexels, Pixabay, Coverr) o resuélvelo con gráficos o animación. Nunca uses material de otros creadores.
3. Registra cada recurso descargado en `assets/LICENCIAS.md` (fuente, URL y licencia).

## Paso 5: Sonido

- La voz al frente, con un volumen final de **-14 LUFS**.
- Música de fondo con licencia libre (Pixabay Music, YouTube Audio Library) acorde al tono del tema, con **ducking automático** bajo la voz y un riser al principio.
- SFX automáticos: whoosh en cada corte, pop en cada texto, impacto en las cifras y en los revelados. Usa Freesound CC0 o Pixabay SFX.
- Sin música con copyright.

## Paso 6: Render

1. **Preview** en baja calidad para que lo revise.
2. Aplica mis correcciones.
3. **Final**: MP4 H.264, resolución y fps según el formato y bitrate alto. Guárdalo en `output/<episodio>.mp4`.
4. Opcional: miniatura o portada (frame clave + título grande) y un `.srt` con los subtítulos.

## Reglas

- No toques el contenido de la voz.
- Pide confirmación después del Paso 1 (análisis) y del Paso 2 (plan de escenas) antes de renderizar.
- Si falta algo (clips, marca, música preferida), pregúntamelo; no lo inventes.
- Mantén el sistema reutilizable: un audio nuevo = un `episodes/<episodio>.json` nuevo + render.
- Documenta el flujo en `video-engine/README.md`.

## Ajuste por nicho (rellena o deja que lo propongas)

- Tono visual: `[ej. agresivo/neón para gaming · limpio/minimal para finanzas · cálido para cocina]`
- Color de acento: `[HEX]` · Fuente: `[ej. Anton / Bebas Neue / Montserrat ExtraBold]`
- Ritmo: `[rápido: cortes cada 2 s · medio: cada 3–4 s]`
