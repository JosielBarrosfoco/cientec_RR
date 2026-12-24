// Serve a pasta dist como a Vercel: arquivos estáticos, 404.html com status 404
// e os cabeçalhos de segurança do vercel.json, para os testes valerem para a produção.
import { createServer } from "http";
import { existsSync, readFileSync, statSync } from "fs";
import { extname, join, normalize } from "path";

const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".woff2": "font/woff2",
  ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".webmanifest": "application/manifest+json",
};
const { headers } = JSON.parse(readFileSync("vercel.json", "utf8"));
const securityHeaders = Object.fromEntries(
  headers
    .find((rule) => rule.source === "/(.*)")
    .headers.map(({ key, value }) => [key, value])
    // Só faz sentido em HTTPS; em http://localhost quebraria o carregamento.
    .filter(([key]) => key !== "Strict-Transport-Security")
    .map(([key, value]) => [key, value.replace("; upgrade-insecure-requests", "")])
);
const port = Number(process.env.PORT || 4173);

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://localhost").pathname));
  let file = join("dist", path === "/" ? "index.html" : path);
  let status = 200;
  if (!existsSync(file) || !statSync(file).isFile()) {
    file = "dist/404.html";
    status = 404;
  }
  res.writeHead(status, { ...securityHeaders, "Content-Type": types[extname(file)] || "application/octet-stream" });
  res.end(readFileSync(file));
}).listen(port, () => console.log(`http://localhost:${port}`));
