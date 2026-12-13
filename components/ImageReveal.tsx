"use client";

import { ReactNode, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/** Descubre la imagen de arriba hacia abajo al entrar en pantalla. */
export default function ImageReveal({ children }: { children: ReactNode }) {
  // Se observa el contenedor: un elemento totalmente recortado no dispara el observador
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();

  return (
    <div ref={ref}>
      <motion.div
        initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
        animate={inView ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={{ duration: reduce ? 0 : 0.8, ease: [0.77, 0, 0.175, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
