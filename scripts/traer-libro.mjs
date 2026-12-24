// Trae la página del libro desde su carpeta y la adapta a la ruta /ascendido-sin-manual.
// Uso: node scripts/traer-libro.mjs [carpeta web del libro]
// Los cambios se hacen en esa carpeta, no aquí: cada ejecución reemplaza estos archivos.
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const origen = resolve(process.argv[2] || "../web_libro_ascenciendo/web");
const ruta = "/ascendido-sin-manual";
const sitio = "https://nextidealab.com";
const publico = join("public", ruta), paginas = "libro";
const sinUso = new Set(["escritorio.webp", "lider-equipo.webp", "lider-conversa.webp", "taller-mesa.webp", ".DS_Store"]);

const enlaces = (t) =>
  t
    .replaceAll(`href="${sitio}/`, 'href="/')
    .replaceAll('href="./"', `href="${ruta}"`)
    .replaceAll('href="./#', `href="${ruta}#`)
    .replaceAll('href="taller.html', `href="${ruta}/taller`)
    .replaceAll('href="terminos.html', `href="${ruta}/terminos`)
    .replace(/(href|src)="(assets|css|js)\//g, `$1="${ruta}/$2/`);

const codigo = (t) =>
  t
    .replace(/(['"`])assets\//g, `$1${ruta}/assets/`)
    .replaceAll('src="assets/', `src="${ruta}/assets/`)
    .replaceAll("'terminos.html'", `'${ruta}/terminos'`)
    .replaceAll("'api/leads'", "'/api/libro/capitulo'")
    .replaceAll("'api/taller'", "'/api/libro/taller'");

await rm(publico, { recursive: true, force: true });
await rm(paginas, { recursive: true, force: true });
await mkdir(join(publico, "js"), { recursive: true });
await mkdir(paginas, { recursive: true });
await cp(join(origen, "css"), join(publico, "css"), { recursive: true });
await cp(join(origen, "assets"), join(publico, "assets"), { recursive: true, filter: (f) => !sinUso.has(f.split("/").pop()) });

for (const f of (await readdir(join(origen, "js"))).filter((f) => f.endsWith(".js")))
  await writeFile(join(publico, "js", f), codigo(await readFile(join(origen, "js", f), "utf8")));

for (const [f, sub, imagen] of [["index", "", "compartir"], ["taller", "/taller", "compartir-taller"], ["terminos", "/terminos", "compartir"]]) {
  const url = sitio + ruta + sub;
  const social = [
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="es_PE">`,
    `<meta property="og:site_name" content="Next Idea Lab">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${sitio}${ruta}/assets/${imagen}.jpg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<link rel="canonical" href="${url}">`,
  ].join("\n");
  const html = enlaces(await readFile(join(origen, `${f}.html`), "utf8")).replace(/<meta property="og:image"[^>]*>/, social);
  const suelto = html.match(/(?:href|src)="(?!https?:|mailto:|data:|#|\/)[^"]*"/g);
  if (suelto) throw new Error(`${f}.html tiene rutas sin adaptar: ${suelto.join(", ")}`);
  await writeFile(join(paginas, `${f}.html`), html);
}
console.log("Página del libro actualizada en", publico, "y", paginas);
