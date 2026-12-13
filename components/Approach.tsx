"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { PILLARS } from "@/lib/content";

const label = "text-xs font-semibold uppercase tracking-[0.2em] text-indigo";

export default function Approach() {
  // Todos cerrados al llegar; se abre uno a la vez
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="enfoque" className="scroll-mt-20 bg-paper py-12 md:py-20">
      <div className="container-lab">
        <Reveal className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="section-label">Qué se practica</span>
            <h2 className="mt-5 text-balance font-display text-3xl font-semibold leading-tight md:text-4xl">Cinco frentes, un mismo laboratorio.</h2>
            <p className="mt-4 text-base text-ink/70">Cada frente es un área que puedes practicar. Abre el que te interese.</p>
          </div>
          <p className="flex items-start gap-3 rounded-xl border border-indigo/20 bg-white p-4 text-sm leading-relaxed text-ink/80 lg:col-span-7">
            <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-bold text-ink">IA</span>
            Todos nuestros entrenamientos incorporan la aplicación práctica de herramientas de Inteligencia Artificial.
          </p>
        </Reveal>

        <ul className="mt-8 border-t border-ink/15">
          {PILLARS.map((p, i) => {
            const open = active === i;
            return (
              <li key={p.id} className="border-b border-ink/15">
                <h3>
                  <button
                    type="button"
                    id={`frente-${p.id}`}
                    aria-expanded={open}
                    aria-controls={`panel-${p.id}`}
                    onClick={() => setActive(open ? null : i)}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 py-4 text-left md:gap-x-6 lg:grid-cols-[auto_1fr_1.5fr_auto]"
                  >
                    <span className="font-display text-sm font-semibold text-indigo">0{i + 1}</span>
                    <span className={`font-display text-lg font-semibold transition-colors duration-150 group-hover:text-indigo md:text-xl ${open ? "text-indigo" : "text-ink"}`}>{p.title}</span>
                    <span className="col-start-2 row-start-2 hidden text-sm leading-snug text-ink/70 md:block lg:col-start-3 lg:row-start-1">{p.result}</span>
                    <span aria-hidden="true" className={`col-start-3 row-start-1 text-2xl font-light text-indigo transition-transform duration-200 ease-out-strong lg:col-start-4 ${open ? "rotate-45" : ""}`}>+</span>
                  </button>
                </h3>
                <div
                  id={`panel-${p.id}`}
                  role="region"
                  aria-labelledby={`frente-${p.id}`}
                  inert={!open}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out-strong motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <div className="mb-6 grid gap-8 rounded-xl bg-white p-6 md:grid-cols-2 md:p-8">
                      <p className="font-display text-lg font-semibold leading-snug text-ink md:hidden">{p.result}</p>
                      {[
                        ["Qué desarrollas", p.skills],
                        ["Temas centrales", p.topics],
                      ].map(([title, items]) => (
                        <div key={title as string}>
                          <h4 className={label}>{title}</h4>
                          <ul className="mt-4 flex flex-col gap-3">
                            {(items as string[]).map((t) => (
                              <li key={t} className="flex items-start gap-3 text-base leading-snug text-ink/85">
                                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo" />
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
