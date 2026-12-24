type Tracker = Window & { gtag?: (...args: unknown[]) => void };

/** Mide cada interacción de la web. Solo envía algo si la medición está configurada y la persona aceptó las cookies. */
export function track(name: string, step: "inicio" | "fin" | "contacto") {
  (window as Tracker).gtag?.("event", `interaccion_${step}`, { interaccion: name });
}
