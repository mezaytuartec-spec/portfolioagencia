# Portfolio agencia de edición

Una web por especialidad, cada una en su propia ruta y sin links hacia las demás:

| Ruta | Contenido |
|---|---|
| `/gaming` | Gaming (pestañas Largos / Shorts) |
| `/cinematic` | Cinematic y documental |
| `/podcast` | Podcast y entrevistas |
| `/ia` | Videos hechos con IA |
| `/shorts` | Shorts y redes (motion graphics, lifestyle, comentario, montaje) |
| `/` | Página neutra con solo el contacto |

Todas llevan `noindex` y `robots.txt` bloquea buscadores: solo se entra con el link directo.

## Cambiar textos o videos
1. Editar `src/pages.mjs` (textos ES/EN, lista de videos, contacto).
2. Si es un video de YouTube: `yt("ID", "Título", "Etiqueta")`. Si es un archivo propio: copiarlo (comprimido, mp4) y su miniatura a `public/<ruta>/assets/video` y `.../poster`, y usar `local("nombre", ...)`.
3. Regenerar: `node build.mjs` (con `SITE_URL=https://tu-dominio.com node build.mjs` para fijar la imagen de vista previa de Discord).
4. Probar: `node dev-server.mjs` y abrir http://localhost:5173/gaming

## Deploy
Vercel: importar este repo. No necesita build; `vercel.json` ya apunta a `public/`.
