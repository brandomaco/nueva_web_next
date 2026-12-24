import { NextResponse } from "next/server";
import { avisar, esCorreo, leerFormulario, texto } from "@/lib/libro";

export async function POST(request: Request) {
  const b = await leerFormulario(request);
  if (!b) return NextResponse.json({ ok: false }, { status: 400 });
  // Campo trampa: las personas no lo ven, los robots lo llenan
  if (b.web) return NextResponse.json({ ok: true, enviado: true });

  const nombre = texto(b.nombre, 120), empresa = texto(b.empresa), correo = texto(b.correo);
  if (!nombre || !empresa || !esCorreo(correo)) return NextResponse.json({ ok: false }, { status: 422 });
  const senales = (Array.isArray(b.senales) ? b.senales : []).slice(0, 8).map((s) => texto(s, 40)).filter(Boolean);

  const enviado = await avisar({
    name: nombre,
    email: correo,
    phone: texto(b.telefono, 40),
    audience: "empresa",
    company: empresa,
    size: texto(b.lideres, 40),
    interest: "Taller Ascendido sin manual",
    message: [
      `Ciudad y país: ${texto(b.lugar)}`,
      `Modalidad: ${texto(b.modalidad, 40)}`,
      `Señales marcadas: ${senales.join(", ") || "Ninguna"}`,
      `Qué busca con el taller: ${texto(b.mensaje, 3000) || "No lo indicó"}`,
    ].join("\n"),
    page: "/ascendido-sin-manual/taller",
  });
  // Si no se pudo enviar, la página ofrece mandarlo por correo o WhatsApp
  return NextResponse.json({ ok: true, enviado });
}
