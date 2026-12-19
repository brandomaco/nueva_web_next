export const SITE = {
  name: "Next Idea Lab",
  email: "administracion@nextidealab.com.pe",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nextidealab.com",
  /** Solo dígitos con código de país, ej. 51999999999. Se puede cambiar con NEXT_PUBLIC_WHATSAPP. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "51944335240",
  /** Enlace de agenda (Calendly, Google Calendar, etc.). Vacío = no se muestra. */
  agendaUrl: process.env.NEXT_PUBLIC_AGENDA_URL || "",
  instagram: "https://www.instagram.com/nextidealabpe",
  linkedin: "https://www.linkedin.com/company/nextidealabpe",
};

/** Texto que aparece escrito al abrir el chat desde la web; la persona lo completa antes de enviarlo. */
export const WHATSAPP_MENSAJE = "Hola, visité su web, quiero mayor información sobre ";

export function whatsappLink(text: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}
