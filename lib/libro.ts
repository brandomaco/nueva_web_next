import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** El mismo contador de visitas de app/layout.tsx: estas páginas no pasan por allí. */
const CONTADOR = `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "4cedd2e51aa94c6392b5ef8dd16257a1"}'></script>`;

/** Página del libro: HTML propio, sin el menú ni el pie de esta web. Se lee una sola vez, al compilar. */
export async function paginaLibro(archivo: "index" | "taller" | "terminos") {
  let html = await readFile(join(process.cwd(), "libro", `${archivo}.html`), "utf8");
  if (process.env.NODE_ENV === "production") html = html.replace("</body>", `${CONTADOR}\n</body>`);
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

/** Lee el cuerpo de un formulario del libro. Devuelve null si no es válido. */
export async function leerFormulario(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const raw = await request.text();
    if (raw.length > 8000) return null;
    const body = JSON.parse(raw);
    return body && typeof body === "object" ? body : null;
  } catch {
    return null;
  }
}

export const texto = (v: unknown, max = 160) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const esCorreo = (v: string) => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(v);

/** Envía a administracion@ con el mismo Apps Script del formulario principal (ver CONECTAR_FORMULARIO.md). */
export async function avisar(datos: Record<string, string>): Promise<boolean> {
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return false;
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...datos, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8_000),
    });
    // Apps Script responde 200 aunque falle: se revisa el contenido
    const reply = (await res.text()).trim();
    return res.ok && !reply.startsWith("<") && !/"ok"\s*:\s*false/.test(reply);
  } catch {
    return false;
  }
}
