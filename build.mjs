// Genera public/<slug>/index.html para cada página de src/pages.mjs
//   node build.mjs                                   -> genera
//   SITE_URL=https://tudominio.com node build.mjs    -> además fija la imagen de vista previa (Discord la necesita absoluta)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pages, contact } from "./src/pages.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const tpl = readFileSync(join(root, "src/template.html"), "utf8");
const siteUrl = (process.env.SITE_URL || "").replace(/\/$/, "");
// versión de los archivos compartidos: cambia si cambia el contenido, así nadie ve HTML nuevo con JS/CSS viejo en caché
const ver = f => createHash("md5").update(readFileSync(join(root, "public/shared", f))).digest("hex").slice(0, 8);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const niches = pages.filter(p => p.slug);
// rutas de los archivos de cada página -> absolutas, para que funcionen con y sin "/" final
const absOf = p => v => ({ ...v, poster: "/" + p.slug + "/" + v.poster, ...(v.src ? { src: "/" + p.slug + "/" + v.src } : {}) });

for (const p of pages) {
  const site = { slug: p.slug, copy: p.copy, contact };
  if (p.home) {
    // la raíz junta todas las especialidades (y es la única que linkea a cada una)
    site.groups = niches.map(n => ({ slug: n.slug, name: { es: n.copy.es.eyebrow, en: n.copy.en.eyebrow }, videos: n.videos.map(v => ({ ...absOf(n)(v), niche: n.slug })) }));
  } else site.videos = p.videos.map(absOf(p));
  const html = tpl
    .replaceAll("{{TITLE}}", esc(p.title))
    .replaceAll("{{DESC}}", esc(p.desc))
    .replaceAll("{{CSSV}}", ver("style.css"))
    .replaceAll("{{JSV}}", ver("app.js"))
    .replaceAll("{{OGIMG}}", (siteUrl || "") + "/shared/img/og.jpg")
    .replace("{{SITE_JSON}}", () => JSON.stringify(site).replace(/</g, "\\u003c"));
  const dir = join(root, "public", p.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
  console.log("ok  /" + p.slug);
}
