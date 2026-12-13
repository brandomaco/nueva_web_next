/**
 * Fotos de la web. Mientras un espacio no tenga foto, se muestra el panel de marca.
 * Para cambiar una: guardarla en public/images/fotos y describirla aquí.
 * Las actuales las entregó Next Idea Lab (dic. 2026).
 * Conviene reemplazarlas por fotos de talleres propios, con permiso de quienes aparecen.
 */
export type Photo = { src: string; alt: string; position?: string; mobilePosition?: string; wide?: boolean }; // encuadre del recorte; wide: foto apaisada, el recuadro respeta su proporción

export const PHOTOS: Partial<Record<"inicio" | "empresas" | "profesionales" | "certificaciones", Photo>> = {
  inicio: { src: "/images/fotos/equipo-inicio.webp", alt: "Seis profesionales sonriendo alrededor de una laptop en su oficina", wide: true },
  empresas: { src: "/images/fotos/equipo-tablero.webp", alt: "Equipo en una sala de reuniones siguiendo cómo se ordenan notas adhesivas en un tablero", wide: true },
  profesionales: { src: "/images/fotos/equipo-sala.webp", alt: "Cuatro profesionales conversando en la sala de estar de su oficina", wide: true },
  certificaciones: { src: "/images/fotos/equipo-taller.webp", alt: "Equipo trabajando con notas adhesivas, láminas y laptops en su oficina", wide: true },
};
