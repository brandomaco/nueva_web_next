"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "./Reveal";
import { TESTIMONIALS } from "@/lib/content";

function Group({ copy = false }: { copy?: boolean }) {
  return (
    <ul className={`marquee-group flex gap-4 pr-4 md:gap-6 md:pr-6 ${copy ? "marquee-copy" : ""}`} aria-hidden={copy || undefined}>
      {TESTIMONIALS.map((t) => (
        <li key={t.name} className="flex w-72 flex-shrink-0 md:w-[23rem]">
          <figure className="flex w-full flex-col rounded-xl bg-white p-6 text-ink md:p-8">
            <blockquote className="flex-1 font-display text-base font-semibold leading-snug md:text-lg">“{t.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 text-sm">
              <Image src={`/images/clients/${t.flag}`} alt="" width={64} height={64} loading="eager" className="h-10 w-10 flex-shrink-0 rounded-full border border-ink/10 object-cover" />
              <span>
                <span className="block font-semibold text-ink">{t.name}</span>
                <span className="block text-ink/70">{t.country}</span>
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

/** Las tarjetas se deslizan de lado a lado. Se detienen con el mouse, con el dedo o con el botón. */
export default function Testimonials() {
  const [paused, setPaused] = useState(false);
  if (!TESTIMONIALS.length) return null;
  return (
    <section aria-labelledby="testimonios" className="bg-indigo-950 py-12 text-white md:py-20">
      <div className="container-lab">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-mint">Testimonios</p>
          <h2 id="testimonios" className="mt-4 max-w-xl text-balance font-display text-3xl font-semibold leading-tight md:mt-5 md:text-4xl">Lo que se practica, se queda.</h2>
        </Reveal>
      </div>
      <Reveal className={`mt-8 md:mt-10 ${paused ? "marquee-paused" : ""}`}>
        <div className="marquee">
          <div className="marquee-track marquee-slow">
            <Group />
            <Group copy />
          </div>
        </div>
      </Reveal>
      <div className="container-lab mt-3 flex justify-end motion-reduce:hidden">
        <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-[44px] text-xs font-medium text-white/70 transition-colors duration-150 hover:text-white">
          {paused ? "▶ Reanudar testimonios" : "❚❚ Pausar testimonios"}
        </button>
      </div>
    </section>
  );
}
