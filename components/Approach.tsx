"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    id: "equipos",
    title: "Agilidad de Equipos",
    topics: [
      "Mindset Ágil",
      "El Framework Scrum",
      "El Método Kanban",
      "Agilidad en Talento Humano",
      "Inteligencia Artificial (nuevo)",
    ],
  },
  {
    id: "empresarial",
    title: "Agilidad Empresarial",
    topics: [
      "Agile Coaching",
      "Planificación y Ejecución Estratégica",
      "Accountability en la gestión de objetivos",
      "Pensamiento Sistémico",
    ],
  },
  {
    id: "liderazgo",
    title: "Liderazgo Ágil",
    topics: [
      "Liderazgo con Management 3.0",
      "Pensamiento Crítico",
      "Facilitación con Estructuras Liberadoras y Herramientas Digitales",
      "Power Skills",
    ],
  },
  {
    id: "cultura",
    title: "Cultura Organizacional",
    topics: [
      "Gestión del Cambio",
      "Transformación Cultural",
      "Seguridad Psicológica",
      "Felicidad Organizacional",
      "Transformación ágil",
    ],
  },
];

export default function Approach() {
  const [active, setActive] = useState(0);

  return (
    <section id="enfoque" className="bg-ink py-28 text-white md:py-36">
      <div className="container-lab">
        <Reveal>
          <span className="section-label text-white/60 before:bg-mint">
            El enfoque de nuestros entrenamientos
          </span>
          <h2 className="mt-6 max-w-2xl text-balance font-display text-3xl font-light leading-tight md:text-4xl">
            Estamos transformando cómo los líderes potencian sus competencias.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/55">
            Nota: nuestros entrenamientos incorporan la aplicación práctica de
            herramientas de Inteligencia Artificial.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            {PILLARS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                className={`group flex w-full items-center justify-between border-b border-white/10 py-6 text-left transition-colors first:border-t ${
                  active === i ? "text-mint" : "text-white/50 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-5">
                  <span className="font-display text-sm">0{i + 1}</span>
                  <span className="font-display text-xl font-normal md:text-2xl">
                    {p.title}
                  </span>
                </span>
                <span
                  className={`text-lg transition-transform duration-300 ${
                    active === i ? "rotate-45 text-mint" : "text-white/30"
                  }`}
                >
                  +
                </span>
              </button>
            ))}
          </div>

          <div className="relative lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={PILLARS[active].id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-sm border border-white/10 bg-white/[0.03] p-8 md:p-12"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  Temas centrales
                </span>
                <ul className="mt-6 flex flex-col gap-4">
                  {PILLARS[active].topics.map((t) => (
                    <li key={t} className="flex items-start gap-4 text-lg font-light leading-snug text-white/85">
                      <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-mint" />
                      {t}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-16 flex flex-wrap gap-3 border-t border-white/10 pt-10">
          {["Agilidad", "Liderazgo", "Cultura", "Talento Humano", "Coaching", "Estrategia", "Facilitación"].map(
            (tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.08em] text-white/60"
              >
                {tag}
              </span>
            )
          )}
        </Reveal>
      </div>
    </section>
  );
}
