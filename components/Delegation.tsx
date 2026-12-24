"use client";

import { useCallback, useRef, useState } from "react";
import InquiryLink from "./InquiryLink";
import { Reveal } from "./Reveal";
import { track } from "@/lib/track";

// Escala de delegación de Next Idea Lab, del libro “Ascendido sin manual” (p. 66 y 67): nombres y frases literales
const LEVELS = [
  { name: "Hazlo así", say: "Hazlo de esta forma y avísame cuando termines." },
  { name: "Propón y yo decido", say: "Revisa las opciones y tráeme tu recomendación." },
  { name: "Decide y avísame antes", say: "Decide tú y muéstramelo antes de enviarlo." },
  { name: "Hazlo y cuéntame", say: "Hazlo y el viernes me cuentas cómo te fue." },
  { name: "Es tuyo", say: "Esto es tuyo. Si me necesitas, aquí estoy." },
];

// Casos del libro, resumidos: Renata y Sofía (p. 68 y 69), Gabriel y Mónica (p. 75)
const CASES = [
  { title: "Sofía arma un reporte por primera vez.", text: "Se entrega cada lunes. Si sale con un error, hay tiempo de corregirlo.", level: 2, why: "Es nueva en la tarea, pero el error se puede corregir. Así aprende a pensarla y tú decides." },
  { title: "Sofía ya cumplió tres lunes seguidos.", text: "El reporte llegó a tiempo y sin errores. El próximo va para gerencia.", level: 3, why: "Cumplió lo acordado, así que sube un nivel: ella decide y tú lo ves antes de que se envíe." },
  { title: "Mónica te avisa de una falla y ya sabe cómo resolverla.", text: "Conoce bien el equipo que opera y propone coordinar con mantenimiento.", level: 4, why: "Trajo el problema con una propuesta. Ella da el siguiente paso y mañana te cuenta cómo quedó." },
];

/** Práctica de delegación: mueves cuánto decide la otra persona y lo comparas con la escala. */
export default function Delegation({ interest }: { interest: string }) {
  const [now, setNow] = useState(0);
  const [level, setLevel] = useState(1);
  const [shown, setShown] = useState(false);
  const started = useRef(false);
  // Al pasar de caso el foco va a su título, solo si la persona ya interactuó
  const headingRef = useCallback((node: HTMLElement | null) => {
    if (started.current) node?.focus({ preventScroll: true });
  }, []);

  const end = now === CASES.length;
  const c = CASES[Math.min(now, CASES.length - 1)];
  const l = LEVELS[level - 1];
  const gap = level - c.level;

  function start() {
    if (!started.current) track("escala_delegacion", "inicio");
    started.current = true;
  }
  function next() {
    if (now === CASES.length - 1) track("escala_delegacion", "fin");
    setNow(now + 1);
    setLevel(1);
    setShown(false);
  }

  return (
    <section id="delegar" aria-labelledby="delegar-titulo" className="scroll-mt-20 bg-indigo-950 py-12 text-white md:py-20">
      <div className="container-lab grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-mint">Practica ahora</p>
          <h2 id="delegar-titulo" className="mt-5 text-balance font-display text-3xl font-semibold leading-tight md:text-4xl">¿Cuánto dejarías decidir a tu equipo?</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/80">Tres casos. Mueve la barra hasta el nivel que elegirías y compáralo con la escala de delegación de Next Idea Lab.</p>
        </Reveal>

        <div className="rounded-2xl bg-white p-5 text-ink md:p-8 lg:col-span-7">
          <div className="flex min-h-[31rem] flex-col sm:min-h-[29rem]">
            {end ? (
              <div className="enter my-auto">
                <h3 ref={headingRef} tabIndex={-1} className="text-balance font-display text-2xl font-semibold leading-snug focus:outline-none md:text-3xl">Delegar es decidir cuánto decide la otra persona, y decírselo.</h3>
                <p className="mt-4 text-base leading-relaxed text-ink/75">Ningún nivel es mejor que otro: depende de la experiencia de la persona y de cuánto costaría un error. Delegar con claridad es parte de lo que vas a lograr en este workshop.</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <span onClick={() => track("escala_delegacion", "contacto")} className="contents">
                    <InquiryLink prefill={{ audience: "profesional", interest }} className="btn-primary justify-center">Quiero practicar en el workshop</InquiryLink>
                  </span>
                  <button type="button" onClick={() => { setNow(0); setLevel(1); setShown(false); }} className="btn-ghost justify-center">Repetir</button>
                </div>
                <p className="mt-6 text-sm text-ink/70">
                  La escala y los casos, adaptados, vienen del libro{" "}
                  <a href="/ascendido-sin-manual" className="font-semibold text-indigo underline underline-offset-4">Ascendido sin manual</a>, de Brando Maco. La escala está inspirada en el continuo de liderazgo de Tannenbaum y Schmidt.
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm font-semibold text-indigo">Caso {now + 1} de {CASES.length}</p>
                <h3 key={now} ref={headingRef} tabIndex={-1} className="mt-2 text-balance font-display text-xl font-semibold leading-snug focus:outline-none md:text-2xl">{c.title}</h3>
                <p className="mt-2 text-base leading-snug text-ink/75">{c.text}</p>

                <div className="mt-6">
                  <div aria-hidden="true" className="flex justify-between text-sm font-semibold">
                    <span>Decides tú</span>
                    <span className="text-indigo">Decide tu equipo</span>
                  </div>
                  <div className="relative mt-2 h-12 overflow-hidden rounded-xl bg-ink focus-within:ring-4 focus-within:ring-mint">
                    <span aria-hidden="true" className="absolute inset-0 origin-left bg-indigo transition-transform duration-200 ease-out-strong motion-reduce:transition-none" style={{ transform: `scaleX(${level / 5})` }} />
                    <span aria-hidden="true" className="absolute inset-0 grid grid-cols-5 text-white">
                      {LEVELS.map((x, i) => (
                        <span key={x.name} className="flex items-center justify-center border-r border-white/20 font-display font-semibold last:border-0">{i + 1}</span>
                      ))}
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={level}
                      disabled={shown}
                      aria-label="Cuánto decide la otra persona"
                      aria-valuetext={`Nivel ${level}: ${l.name}`}
                      onPointerDown={start}
                      onChange={(e) => { start(); setLevel(Number(e.target.value)); }}
                      className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0 disabled:cursor-default"
                    />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold">{level}. {l.name}</p>
                  <p className="mt-1 text-base italic text-ink/75">“{l.say.slice(0, -1)}”.</p>
                </div>

                <div aria-live="polite" className="mt-4 flex-1">
                  {shown && (
                    <div className="enter rounded-xl bg-mint/20 p-4">
                      <p className="font-semibold">{gap === 0 ? "Coincides con el libro." : `El libro propone ${gap > 0 ? "empezar más abajo" : "soltar un poco más"}: nivel ${c.level}, ${LEVELS[c.level - 1].name.toLowerCase()}.`}</p>
                      <p className="mt-1 text-base leading-snug text-ink/80">{c.why}</p>
                    </div>
                  )}
                </div>
                <button type="button" onClick={() => { start(); if (shown) next(); else setShown(true); }} className="btn-primary mt-4 justify-center self-start">
                  {shown ? (now === CASES.length - 1 ? "Terminar" : "Siguiente caso") : "Comparar con la escala"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
