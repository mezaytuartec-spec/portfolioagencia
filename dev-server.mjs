// Servidor local para probar:  node dev-server.mjs   ->  http://localhost:5173
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "public");
const port = +process.env.PORT || 5173;
const mime = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".mp4": "video/mp4", ".txt": "text/plain" };

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  else if (!path.extname(f)) f = path.join(f, "index.html");        // /gaming -> /gaming/index.html
  fs.stat(f, (e, st) => {
    if (e || !st.isFile()) { res.writeHead(404); return res.end("404"); }
    const type = mime[path.extname(f).toLowerCase()] || "application/octet-stream";
    const r = req.headers.range;
    if (r) {
      const m = /bytes=(\d*)-(\d*)/.exec(r);
      const s = m[1] ? +m[1] : 0, en = m[2] ? +m[2] : st.size - 1;
      res.writeHead(206, { "Content-Type": type, "Content-Range": `bytes ${s}-${en}/${st.size}`, "Accept-Ranges": "bytes", "Content-Length": en - s + 1 });
      fs.createReadStream(f, { start: s, end: en }).pipe(res);
    } else {
      res.writeHead(200, { "Content-Type": type, "Content-Length": st.size, "Accept-Ranges": "bytes" });
      fs.createReadStream(f).pipe(res);
    }
  });
}).listen(port, () => console.log("http://localhost:" + port));
