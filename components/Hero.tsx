"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const STATS = [
  { value: "6+", label: "años transformando organizaciones" },
  { value: "15+", label: "certificaciones internacionales" },
  { value: "1M+", label: "profesionales impactados vía Certiprof" },
  { value: "3", label: "países: Perú · Ecuador · Colombia" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink pb-0 pt-32 text-white md:pt-40">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-indigo/40 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[480px] w-[480px] rounded-full bg-mint/20 blur-[140px]" />
      </div>

      <div className="container-lab relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3"
        >
          <span className="h-[6px] w-[6px] rounded-full bg-mint" />
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            Training &amp; Consultancy
          </span>
        </motion.div>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance font-display text-[2.75rem] font-light leading-[1.05] tracking-tightest md:text-[4.2rem] lg:text-[4.6rem]"
          >
            Inspiramos mentes.
            <br />
            Potenciamos equipos.
            <br />
            <span className="italic text-mint">Transformamos</span> organizaciones.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:pt-3"
          >
            <p className="max-w-md text-lg font-light leading-relaxed text-white/75">
              Somos una firma peruana de formación y consultoría con más de seis años
              diseñando experiencias vivenciales que empoderan a personas, equipos y
              organizaciones a liderar el cambio con propósito, de forma ágil.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#servicios" className="btn-light">
                Explorar servicios
              </a>
              <a href="#contacto" className="btn-ghost border-white/25 text-white hover:border-white">
                Agenda una llamada
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-24 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/10 py-10 md:grid-cols-4 lg:mt-28"
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl font-light text-mint md:text-5xl">
                {s.value}
              </div>
              <div className="mt-2 max-w-[16ch] text-xs uppercase tracking-[0.1em] text-white/55">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="relative mt-6 h-[1px] w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </section>
  );
}
