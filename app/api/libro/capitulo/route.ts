import { NextResponse } from "next/server";
import { avisar, esCorreo, leerFormulario, texto } from "@/lib/libro";

export async function POST(request: Request) {
  const b = await leerFormulario(request);
  if (!b) return NextResponse.json({ ok: false }, { status: 400 });
  const nombre = texto(b.nombre, 120), correo = texto(b.correo), pais = texto(b.pais, 80);
  if (!nombre || !esCorreo(correo)) return NextResponse.json({ ok: false }, { status: 422 });

  const llego = await avisar({
    name: nombre,
    email: correo,
    audience: "profesional",
    interest: "Capítulo 1 gratis de Ascendido sin manual",
    message: `País: ${pais || "No lo indicó"}. ${b.novedades === true ? "Quiere recibir novedades de Next Idea Lab." : "NO pidió recibir novedades: solo quiere el capítulo 1."}`,
    page: "/ascendido-sin-manual",
  });
  if (!llego) console.error("Capítulo 1: el aviso no se pudo entregar");
  // La persona recibe su capítulo aunque el aviso interno falle
  return NextResponse.json({ ok: true, porCorreo: false });
}
