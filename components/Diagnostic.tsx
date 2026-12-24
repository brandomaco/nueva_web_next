"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./Reveal";
import XProgress from "./XProgress";
import { COURSES, INTERESTS, isPast, PILLARS, TRAINER } from "@/lib/content";
import { prefillContact } from "@/lib/prefill";
import { track } from "@/lib/track";

// El reto se pregunta en palabras de quien responde; cada uno lleva a un frente y a una certificación
const CHALLENGES = [
  { pillar: "equipos", course: "agile-team-leadership", empresa: "Mis equipos necesitan entregar valor más rápido", profesional: "Quiero que mi equipo entregue valor más rápido" },
  { pillar: "empresarial", course: "agile-change-leadership", empresa: "La estrategia no se está traduciendo en resultados", profesional: "Quiero convertir la estrategia en resultados" },
  { pillar: "liderazgo", course: "management-3-0-foundation", empresa: "Nuestros líderes necesitan nuevas formas de liderar", profesional: "Quiero liderar de una forma nueva" },
  { pillar: "cultura", course: "agile-people-leadership", empresa: "La cultura actual frena el cambio", profesional: "Quiero impulsar un cambio de cultura" },
  { pillar: "ia", course: "liderazgo-agil-con-ia", empresa: "Queremos usar la IA y no sabemos por dónde empezar", profesional: "Quiero usar la IA y no sé por dónde empezar" },
];

const AUDIENCES = [
  { label: "Toda mi organización", audience: "empresa", formats: ["Consultorías", "Entrenamientos para Empresas"] },
  { label: "Un equipo específico", audience: "empresa", formats: ["Coaching de Equipos", "Mentorías Grupales"] },
  { label: "Mi desarrollo profesional", audience: "profesional", formats: ["Workshops", "Mentorías Individuales"] },
] as const;

const LEVELS = [
  { empresa: "Recién estamos empezando", profesional: "Recién estoy empezando", advice: "Partimos de las bases, con casos sencillos de tu propio contexto." },
  { empresa: "Probamos cosas, pero sin resultados claros", profesional: "Probé cosas, pero sin resultados claros", advice: "Revisamos qué se intentó y fijamos cómo medir antes de cambiar algo más." },
  { empresa: "Ya avanzamos y queremos el siguiente nivel", profesional: "Ya avancé y quiero el siguiente nivel", advice: "Vamos a retos más exigentes y a sostener lo que ya funciona." },
];

// Formatos según cómo quiere empezar (null = los sugeridos para su audiencia)
const PACES = [
  { label: "Con un taller corto, para probar", empresa: ["Entrenamientos para Empresas"] },
  { label: "Con un programa de varias semanas", empresa: ["Entrenamientos para Empresas", "Mentorías Grupales"] },
  { label: "Con acompañamiento continuo", empresa: ["Coaching de Equipos", "Consultorías"] },
  { label: "Aún no lo sé, recomiéndenme", empresa: null },
];
const WITH_MENTORING = 2;

const SHORT = ["Para quién", "Tu reto", "Punto de partida", "Cómo empezar"];
const TITLES = ["¿Para quién es?", "¿Cuál es tu principal reto hoy?", "¿Desde dónde partes?", "¿Cómo te gustaría empezar?"];
const TOTAL = SHORT.length;
const EASE = [0.23, 1, 0.32, 1] as const;

export default function Diagnostic() {
  const [answers, setAnswers] = useState<number[]>([]);
  const interacted = useRef(false);

  const step = answers.length;
  const done = step === TOTAL;
  const [a, c, l, p] = answers;
  const who = a === undefined ? "empresa" : AUDIENCES[a].audience;

  const options = [
    AUDIENCES.map((x) => x.label),
    CHALLENGES.map((x) => x[who]),
    LEVELS.map((x) => x[who]),
    PACES.map((x) => x.label),
  ];

  // Mueve el foco al título del paso nuevo (solo después de que la persona interactúa)
  const focusHeading = useCallback((node: HTMLHeadingElement | null) => {
    if (!node || !interacted.current) return;
    node.focus({ preventScroll: true });
    // En celular, si el panel quedó más arriba de la pantalla, se vuelve a mostrar desde su inicio
    const panel = node.closest("[data-panel]");
    if (!panel) return;
    const top = panel.getBoundingClientRect().top;
    const showResult = "result" in node.dataset && window.innerWidth < 1024;
    if (top < 80 || showResult) panel.scrollIntoView({ block: "start" });
  }, []);

  function setUpTo(next: number[]) {
    interacted.current = true;
    setAnswers(next);
  }

  // Ignora clics en la pregunta que se está retirando
  function pick(question: number, option: number) {
    if (!interacted.current) track("diagnostico", "inicio");
    if (question === TOTAL - 1) track("diagnostico", "fin");
    interacted.current = true;
    setAnswers((prev) => (prev.length === question ? [...prev, option] : prev));
  }

  const pillar = done ? PILLARS.find((x) => x.id === CHALLENGES[c].pillar)! : null;
  const course = done && who === "profesional" ? COURSES.find((x) => x.slug === CHALLENGES[c].course)! : null;
  const mentoring = done && who === "profesional" && p === WITH_MENTORING;
  const formats: readonly string[] = done && who === "empresa" ? (PACES[p].empresa ?? AUDIENCES[a].formats) : [];

  function talk() {
    if (!pillar) return;
    track("diagnostico", "contacto");
    const route = course ? `${course.title}${mentoring ? " + Mentorías Individuales" : ""}` : formats.join(" + ");
    prefillContact({
      audience: who,
      interest: course ? (mentoring ? "Mentorías Individuales" : course.title) : formats.find((f) => INTERESTS[who].includes(f)),
      message: `Hice el Diagnóstico NEXT en la web.\n\nPara: ${AUDIENCES[a].label}\nReto: ${CHALLENGES[c][who]}\nPunto de partida: ${LEVELS[l][who]}\nCómo empezar: ${PACES[p].label}\nRuta sugerida: ${pillar.title} (${route})`,
    });
  }

  const caption = "text-xs font-semibold uppercase tracking-[0.2em] text-white/60";

  return (
    <section id="diagnostico" className="scroll-mt-20 bg-white py-12 md:py-20">
      <div className="container-lab grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <span className="section-label">Diagnóstico NEXT</span>
          <h2 className="mt-5 text-balance font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">
            ¿Cuál es tu <span className="text-indigo">next</span>?
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-ink/65">
            Cuatro preguntas y te sugerimos por dónde empezar. Toma un minuto.
          </p>

          <ol className="mt-8 hidden border-t border-ink/10 lg:block">
            {SHORT.map((short, i) => (
              <li key={short} className="border-b border-ink/10">
                <button
                  type="button"
                  disabled={i >= step}
                  onClick={() => setUpTo(answers.slice(0, i))}
                  className="flex w-full items-start gap-4 py-3.5 text-left disabled:cursor-default"
                >
                  <span className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors duration-200 ${i < step ? "bg-indigo text-white" : i === step ? "border-2 border-indigo text-indigo" : "border border-ink/20 text-ink/50"}`}>
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{short}</span>
                    <span className="block text-sm text-ink/60">{i < step ? options[i][answers[i]] : "Pendiente"}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </Reveal>

        <div data-panel className="scroll-mt-24 rounded-2xl bg-paper p-5 md:p-10 lg:col-span-8">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">
              {done ? "Tu ruta sugerida" : `Pregunta ${step + 1} de ${TOTAL}`}
            </p>
            <XProgress value={step / TOTAL} right="#5E17EB" className="h-9 w-auto flex-shrink-0 text-ink md:h-11" />
          </div>

          <div className="mt-5 md:min-h-[300px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8, transition: { duration: 0.12, ease: EASE } }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                {!done && (
                  <>
                    <h3 ref={focusHeading} tabIndex={-1} className="font-display text-2xl font-semibold text-ink focus:outline-none md:text-3xl">
                      {TITLES[step]}
                    </h3>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {options[step].map((label, i) => (
                        <button
                          key={label}
                          type="button"
                          onClick={() => pick(step, i)}
                          className="group flex min-h-[56px] sm:min-h-[88px] sm:odd:last:col-span-2 items-center justify-between gap-4 rounded-xl border border-ink/10 bg-white px-4 py-3 text-left text-[0.95rem] sm:px-5 sm:py-4 sm:text-base font-medium text-ink transition-[border-color,transform] duration-150 ease-out-strong hover:border-indigo active:scale-[0.98]"
                        >
                          {label}
                          <span aria-hidden="true" className="text-ink/30 transition-[transform,color] duration-150 ease-out-strong group-hover:translate-x-1 group-hover:text-indigo">→</span>
                        </button>
                      ))}
                    </div>
                    {step > 0 && (
                      <button type="button" onClick={() => setUpTo(answers.slice(0, -1))} className="mt-5 min-h-[44px] text-sm font-medium text-ink/60 transition-colors duration-150 hover:text-ink">
                        ← Volver
                      </button>
                    )}
                  </>
                )}

                {pillar && (
                  <div className="rounded-xl bg-ink p-5 text-white md:p-8">
                    <h3 ref={focusHeading} data-result tabIndex={-1} className="font-display text-2xl font-semibold text-mint focus:outline-none md:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/80">{LEVELS[l].advice}</p>

                    {course && (
                      <div className="mt-5">
                        <p className={caption}>Tu certificación recomendada</p>
                        <div className="mt-3 flex items-center gap-3 rounded-xl bg-white p-4 text-ink md:gap-4">
                          {course.badge && <Image src={`/images/partners/${course.badge}.png`} alt="" width={300} height={270} className="h-auto w-16 flex-shrink-0 md:w-24" />}
                          <div className="min-w-0">
                            <p className="font-display text-lg font-semibold leading-snug">{course.title}</p>
                            <p className="mt-1 text-sm text-ink/70">{isPast(course) ? "Nueva fecha por confirmar" : course.dates}</p>
                            <p className="text-sm text-ink/70">Dicta {TRAINER.name}</p>
                            <Link href={`/cursos/${course.slug}`} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-indigo underline underline-offset-4">
                              Ver certificación
                            </Link>
                          </div>
                        </div>
                        {mentoring && <p className="mt-3 text-sm leading-relaxed text-white/80">Como buscas acompañamiento continuo, súmale <strong className="text-white">Mentorías Individuales</strong>.</p>}
                      </div>
                    )}

                    <div className="mt-6 grid gap-6 border-t border-white/15 pt-6 md:grid-cols-2">
                      <div>
                        <p className={caption}>Temas a trabajar</p>
                        <ul className="mt-3 flex flex-col gap-2 text-sm leading-snug text-white/85">
                          {pillar.topics.map((t) => (
                            <li key={t} className="flex gap-3">
                              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-mint" />
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {formats.length > 0 && (
                        <div>
                          <p className={caption}>Formatos recomendados</p>
                          <ul className="mt-3 flex flex-col gap-2">
                            {formats.map((f) => (
                              <li key={f} className="border-b border-white/10 pb-2 font-display text-base font-semibold text-white">{f}</li>
                            ))}
                          </ul>
                          <Link href="/empresas#ciclo-next" className="mt-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-mint underline underline-offset-4">
                            Cómo trabajamos: Ciclo NEXT
                          </Link>
                        </div>
                      )}
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 md:mt-8">
                      <a href="#contacto" onClick={talk} className="btn-light">Contáctanos</a>
                      <button type="button" onClick={() => setUpTo([])} className="min-h-[44px] text-sm font-medium text-white/70 transition-colors duration-150 hover:text-white">
                        Empezar de nuevo
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
