import { SITE, whatsappLink } from "@/lib/site";

export function WhatsAppIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 0 1-13.4 7.85L3 21l1.2-4.4A9 9 0 1 1 21 12Z" />
      <path fill="currentColor" stroke="none" d="M9.3 7.6c.3 0 .5 0 .7.5l.8 1.9c.1.2.1.4 0 .5l-.6.8c-.1.2-.2.3 0 .6.4.7 1 1.3 1.6 1.8.6.4 1.2.7 1.5.8.2.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .2 0 1-.5 1.5s-1.200.9-1.900.9c-.500 0-1.200-.100-2.200-.500-2.800-1.200-4.700-4-4.900-4.200-.100-.200-1.100-1.500-1.100-2.800 0-1.400.7-2 .9-2.300.300-.300.600-.400.800-.400h.800Z" />
    </svg>
  );
}

/** Botón flotante de computadora. En celular WhatsApp va en la barra de arriba (Navbar), para no tapar contenido. */
export default function WhatsAppButton() {
  if (!SITE.whatsapp) return null;
  return (
    <a
      href={whatsappLink("Hola, quiero solicitar una propuesta.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-40 hidden lg:flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-150 ease-out-strong active:scale-95"
    >
      <WhatsAppIcon />
    </a>
  );
}
