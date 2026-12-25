# The $1 Christmas Mansion Scam

Short vertical de 1080×1920 a 60 fps, hecho por código.

- **Rehacer el audio:** `node audio/times.js > audio/times.json && ./audio/master.sh`
- **Rehacer el video:** `./render.sh out/nuevo.mp4` (unos minutos)
- **Ver cuadros sueltos:** `node sheet.js hoja.jpg 1.2 5.0 40:42:0.1`
- **Buscar brazos que saltan entre cuadros:** `node armcheck.js 60`
- **Comprobar las piernas (rectas de pie, sin cruzarse, rodilla hacia su lado):** `node legcheck.js`
- **Rehacer portada:** `node cover.js out/cover.png`
- **Rehacer subtítulos:** `node docs/make_srt.js > out/subtitles_en.srt`
- **Verlo en el navegador:** abre `src/index.html` y escribe `draw(12.5)` en la consola.

Hace falta Node con Playwright, Python con numpy, scipy, soundfile, librosa y mido, ffmpeg, fluidsynth y el banco FluidR3_GM.sf2.

| Para cambiar… | Toca |
|---|---|
| Escenas y movimiento | `src/scenes.js` |
| Personajes, manos y caras | `src/rig.js` |
| Mansión, monedas, boletos, documentos | `src/props.js` |
| Tiempos y subtítulos | `src/timeline.js` |
| Portada | `src/cover.js` |
| Música / efectos y mezcla | `audio/music.py` / `audio/mix.py` |
| Voz | `audio/nolan_raw.mp3`, `audio/nolan_museum.mp3` (frase del museo) y `audio/edit_voice.py` |

Pistas separadas de voz, música y efectos: `audio/stem_*.wav`.
