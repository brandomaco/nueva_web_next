import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo tratamos los datos personales que nos dejas en esta web.",
  alternates: { canonical: "/privacidad" },
};

// BORRADOR: debe revisarlo un abogado antes de publicar (Ley N.º 29733 de Protección de Datos Personales).
const SECTIONS = [
  ["Quién es responsable de tus datos", `${SITE.name}, ubicada en Perú. Puedes escribirnos a ${SITE.email}.`],
  ["Qué datos recogemos", "Los que escribes en el formulario: nombre, correo, celular, organización, cargo, número de participantes, tu interés y tu mensaje."],
  ["Para qué los usamos", "Para responder tu solicitud, preparar y enviarte una propuesta y hacer seguimiento sobre ella. No vendemos tus datos."],
  ["Con quién se comparten", "Con los proveedores tecnológicos que necesitamos para recibir y gestionar solicitudes y correos, que solo los tratan para ese fin. El formulario llega a nuestro correo mediante los servicios de Google (Google Workspace y Apps Script)."],
  ["Cuánto tiempo los conservamos", "El necesario para atender tu solicitud y la relación comercial que surja de ella, o hasta que pidas su eliminación."],
  ["Estadísticas de visitas", "Usamos Cloudflare Web Analytics para saber cuántas visitas recibe la web y qué páginas se ven. No usa cookies ni identifica a las personas."],
  ["Cookies de medición","Si la web usa herramientas de medición o publicidad, solo se activan cuando las aceptas en el aviso de cookies."],
  ["Tus derechos", `Puedes pedir acceso, rectificación, cancelación u oposición sobre tus datos escribiendo a ${SITE.email}.`],
];

export default function Privacidad() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Política de privacidad" text={`${SITE.name} trata tus datos personales solo para atender lo que nos pides.`} />
      <section className="bg-white py-20 md:py-28">
        <div className="container-lab max-w-3xl">
          {SECTIONS.map(([title, text]) => (
            <div key={title} className="border-b border-ink/10 py-8 first:pt-0">
              <h2 className="font-display font-semibold text-2xl text-ink">{title}</h2>
              <p className="mt-3 text-base leading-relaxed text-ink/70">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
