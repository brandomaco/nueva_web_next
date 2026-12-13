export const SITE = {
  name: "Next Idea Lab",
  email: "administracion@nextidealab.com.pe",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nextidealab.com",
  /** Solo dígitos con código de país, ej. 51999999999. Se puede cambiar con NEXT_PUBLIC_WHATSAPP. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "51971379975",
  /** Enlace de agenda (Calendly, Google Calendar, etc.). Vacío = no se muestra. */
  agendaUrl: process.env.NEXT_PUBLIC_AGENDA_URL || "",
  instagram: "https://www.instagram.com/nextidealabpe",
  linkedin: "https://www.linkedin.com/company/nextidealabpe",
};

export function whatsappLink(text: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}
