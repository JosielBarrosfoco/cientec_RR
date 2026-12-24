// Escreve o conteúdo da página dentro de dist/index.html, para que buscadores,
// prévias de link e assistentes leiam o texto sem executar JavaScript.
import { readdirSync, readFileSync, writeFileSync } from "fs";
import { render } from "../node_modules/.prerender/entry-server.js";

const file = "dist/index.html";
const emptyRoot = '<div id="root"></div>';
const template = readFileSync(file, "utf8");

if (!template.includes(emptyRoot)) {
  throw new Error(`${file} não contém ${emptyRoot}: rode "vite build" antes do prerender.`);
}

const html = render("/");
if (!html.includes("<h1")) {
  throw new Error("O prerender não gerou o título principal da página.");
}

// Fontes usadas no topo da página: pré-carregar evita a troca de letra visível.
const preloads = readdirSync("dist/assets")
  .filter((name) => /^(poppins|inter).*\.woff2$/.test(name))
  .map((name) => `<link rel="preload" href="/assets/${name}" as="font" type="font/woff2" crossorigin />`)
  .join("\n    ");

writeFileSync(
  file,
  template
    .replace("</title>", () => `</title>\n    ${preloads}`)
    .replace(emptyRoot, () => `<div id="root">${html}</div>`)
);
console.log(`Prerender: ${(html.length / 1024).toFixed(1)} kB de HTML em ${file}`);
