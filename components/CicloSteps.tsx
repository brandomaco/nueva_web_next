"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import MobileMore from "./MobileMore";

// Método propio. Publicar solo si describe cómo se trabaja realmente.
const STEPS = [
  { letter: "N", title: "Nombrar", question: "¿Qué queremos cambiar?", text: "Definimos el reto real y cómo sabremos que mejoró.", gets: [
      ["Mapa del reto", "El problema, sus causas y a quién afecta."],
      ["Línea base", "Cómo estás hoy, con indicadores para comparar."],
      ["Meta acordada", "Qué significa mejorar y en qué plazo."],
    ] },
  { letter: "E", title: "Ensayar", question: "¿Cómo se hace?", text: "Practicas sin riesgo, con casos de tu propio equipo.", gets: [
      ["Caja de herramientas", "Plantillas y guías ajustadas a tu reto."],
      ["Práctica con feedback", "Ensayas casos de tu equipo y recibes devolución."],
      ["Plan de experimentos", "Qué probar, quién lo hace y cuándo."],
    ] },
  { letter: "X", title: "eXperimentar", question: "¿Funciona en mi equipo?", text: "Lo pruebas en el trabajo real, con acompañamiento.", gets: [
      ["Acompañamiento", "Sesiones de seguimiento mientras aplicas."],
      ["Tablero de avance", "Qué se probó y qué resultados está dando."],
      ["Ajustes a tiempo", "Recomendaciones para destrabar lo que no funciona."],
    ] },
  { letter: "T", title: "Transformar", question: "¿Qué cambió y qué se queda?", text: "Comparamos con la línea base y lo que funcionó se vuelve hábito.", gets: [
      ["Informe antes y después", "Resultados comparados con la línea base."],
      ["Plan de hábitos", "Lo que funcionó, con responsables para sostenerlo."],
      ["Próximo reto", "El siguiente ciclo, ya priorizado."],
    ] },
];

function Step({ step: s, index }: { step: (typeof STEPS)[number]; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Sin JavaScript o con movimiento reducido, todo se ve encendido
  const off = mounted && !inView && !reduced;
  const x = s.letter === "X";
  const delay = { "--delay": `${index * 350}ms` } as CSSProperties;

  return (
    <li ref={ref} className="h-full">
      <article
        style={delay}
        className={`relative grid h-full grid-cols-[2.75rem_1fr] content-start gap-x-3 overflow-hidden rounded-xl p-5 md:flex md:flex-col md:p-7 transition-[opacity,transform] duration-500 ease-out-strong md:[transition-delay:var(--delay)] ${x ? "bg-indigo" : "bg-white/[0.06]"} ${off ? "translate-y-2 opacity-25" : "opacity-100"}`}
      >
        <span aria-hidden="true" style={delay} className={`absolute inset-x-0 top-0 h-1 origin-left bg-mint transition-transform duration-500 ease-out-strong md:[transition-delay:var(--delay)] ${off ? "scale-x-0" : "scale-x-100"}`} />
        <span aria-hidden="true" className={`row-span-4 font-display text-4xl font-bold leading-none md:text-7xl ${x ? "text-mint" : "text-white"}`}>{s.letter}</span>
        <h3 className="font-display text-xl md:mt-6 font-semibold">{s.title}</h3>
        <p className="mt-1 text-sm font-semibold text-mint md:mt-2">{s.question}</p>
        <p className="mt-3 hidden flex-1 text-sm leading-relaxed text-white/75 md:block">{s.text}</p>
        <div className="col-start-2 mt-1 md:mt-6 md:border-t md:border-white/20 md:pt-4">
          <MobileMore label="Ver qué recibes" className="text-mint">
          <p className="mb-3 text-sm leading-relaxed text-white/80 md:hidden">{s.text}</p>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Recibes</p>
          <ul className="mt-3 flex flex-col gap-3">
            {s.gets.map(([name, detail]) => (
              <li key={name} className="flex gap-2.5">
                <span aria-hidden="true" className="text-sm font-bold text-mint">✓</span>
                <span className="text-sm leading-snug">
                  <span className="block font-semibold text-white">{name}</span>
                  <span className="mt-0.5 block text-white/70">{detail}</span>
                </span>
              </li>
            ))}
          </ul>
          </MobileMore>
        </div>
      </article>
    </li>
  );
}

/** Los cuatro pasos se encienden en orden al llegar a la sección. */
export default function CicloSteps() {
  return (
    <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {STEPS.map((s, i) => (
        <Step key={s.letter} step={s} index={i} />
      ))}
    </ol>
  );
}
