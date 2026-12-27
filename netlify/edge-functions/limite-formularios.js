// Frena envíos masivos a los formularios: Netlify bloquea (error 429) a quien supere el límite.
// La función no hace nada más; la petición sigue su camino normal.
export default async () => {};

export const config = {
  path: ["/api/lead", "/api/libro/*"],
  rateLimit: {
    windowLimit: 10, // envíos por persona (IP)
    windowSize: 60, // en segundos
    aggregateBy: ["ip", "domain"],
  },
};
