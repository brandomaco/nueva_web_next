"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import InquiryLink from "./InquiryLink";
import MobileMore from "./MobileMore";
import { Reveal } from "./Reveal";
import XMark from "./XMark";
import { track } from "@/lib/track";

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

// Ejemplos ilustrativos de cómo se vería cada reto en el ciclo (N, E, X, T).
const CASES = [
  { label: "Entregar más rápido", steps: ["Acordamos qué es entregar valor y vemos cuánto trabajo está a medias.", "Tu equipo ordena su propio trabajo y ensaya un ciclo corto.", "Trabaja en ciclos cortos reales, con las prioridades a la vista.", "Comparamos cuánto trabajo se termina ahora y cuánto antes."] },
  { label: "Llevar la estrategia a resultados", steps: ["Identificamos qué objetivo no avanza y qué áreas dependen de él.", "Tus líderes convierten ese objetivo en acciones con responsable.", "Las áreas le hacen seguimiento en sus reuniones de trabajo.", "Comparamos el avance con el del inicio y elegimos otro objetivo."] },
  { label: "Liderar de otra forma", steps: ["Vemos qué decisiones siguen pasando por una sola persona.", "Tus líderes ensayan cómo delegar una tarea de su propio equipo.", "Cada líder delega esa tarea y la acompaña sin retomarla.", "Comparamos quién decide ahora y quién decidía antes."] },
  { label: "Cambiar la cultura", steps: ["Escuchamos qué frena a las personas cuando quieren proponer.", "Tu equipo practica cómo opinar y cómo responder ante un error.", "Prueban un hábito nuevo en sus reuniones de siempre.", "Comparamos cuántas propuestas surgen ahora y cuántas antes."] },
  { label: "Empezar con la IA", steps: ["Elegimos una tarea que hoy le quita tiempo a tu equipo.", "Practican instrucciones claras y revisan las respuestas.", "Usan la IA en esa tarea, con criterio y cuidando los datos.", "Comparamos el tiempo y la calidad con los del inicio."] },
];

function Step({ step: s, index, example, turn }: { step: (typeof STEPS)[number]; index: number; example: string; turn: number }) {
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
        <span key={turn} aria-hidden="true" style={turn ? { animationDelay: `${index * 180}ms` } : delay} className={`${turn ? "ciclo-bar" : ""} absolute inset-x-0 top-0 h-1 origin-left bg-mint transition-transform duration-500 ease-out-strong md:[transition-delay:var(--delay)] ${off ? "scale-x-0" : "scale-x-100"}`} />
        <span aria-hidden="true" className={`row-span-5 font-display text-4xl font-bold leading-none md:text-7xl ${x ? "text-mint" : "text-white"}`}>{s.letter}</span>
        <h3 className="font-display text-xl md:mt-6 font-semibold">{s.title}</h3>
        <p className="mt-1 text-sm font-semibold text-mint md:mt-2">{s.question}</p>
        <p className="mt-3 hidden text-sm leading-relaxed text-white/75 md:block">{s.text}</p>
        <div className="col-start-2 mt-3 rounded-lg bg-white/10 p-3 md:mt-5 md:min-h-[8.5rem] md:p-4 xl:min-h-[10rem] min-[1400px]:min-h-[8.5rem]">
          <p className="text-xs font-semibold text-mint">Por ejemplo</p>
          <p key={turn} style={{ animationDelay: `${index * 180}ms` }} className={`mt-1 text-sm leading-snug text-white md:text-base md:leading-snug ${turn ? "enter" : ""}`}>{example}</p>
        </div>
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

/** La persona elige su reto y los cuatro pasos se encienden en orden con ese caso. */
export default function CicloSteps() {
  const [{ now, turn }, setPick] = useState({ now: 0, turn: 0 });
  const pick = (i: number) => {
    if (i === now && turn) return;
    if (!turn) track("ciclo_next", "inicio");
    setPick({ now: i, turn: turn + 1 });
  };

  return (
    <>
      <div role="group" aria-labelledby="ciclo-reto" className="mt-8">
        <p id="ciclo-reto" className="text-base font-medium text-white md:text-lg">Elige un reto y mira cómo lo trabajaríamos:</p>
        <div className="mt-4 flex flex-wrap gap-2 md:gap-3">
          {CASES.map((c, i) => (
            <button
              key={c.label}
              type="button"
              aria-pressed={now === i}
              onClick={() => pick(i)}
              className="min-h-[44px] rounded-full border border-white/30 px-4 text-sm font-semibold text-white transition-[background-color,border-color,color,transform] duration-150 ease-out-strong hover:border-white active:scale-[0.97] aria-pressed:border-mint aria-pressed:bg-mint aria-pressed:text-ink md:px-5"
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <ol className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 xl:grid-cols-4">
        {STEPS.map((s, i) => (
          <Step key={s.letter} step={s} index={i} example={CASES[now].steps[i]} turn={turn} />
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">{turn ? `Ejemplo: ${CASES[now].label}. ${CASES[now].steps.join(" ")}` : ""}</p>

      <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <p className="flex items-center gap-4 text-base text-white/75">
          <XMark key={turn} animate className="h-7 w-7 flex-shrink-0 text-mint" />
          Al cerrar la T empieza una nueva N: siempre hay un next.
        </p>
        <span onClick={() => track("ciclo_next", "contacto")}>
          <InquiryLink prefill={{ audience: "empresa", message: turn ? `Quiero aplicar el Ciclo NEXT en mi organización.\n\nReto: ${CASES[now].label}` : "Quiero conocer cómo aplicar el Ciclo NEXT en mi organización." }} className="btn-light">
            Aplicarlo en mi organización
          </InquiryLink>
        </span>
      </Reveal>
    </>
  );
}
