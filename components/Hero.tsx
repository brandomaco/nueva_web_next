import Link from "next/link";
import type { CSSProperties } from "react";
import Visual from "./Visual";
import { PHOTOS } from "@/lib/photos";

const STATS = [
  { value: 6, suffix: "+", label: "años de experiencia" },
  { value: 15, suffix: "+", label: "organizaciones confían en nosotros" },
  { value: 7, suffix: "", label: "países con presencia" },
];

export default function Hero() {
  return (
    <section id="top" className="bg-white pb-8 pt-10 md:pb-10 md:pt-16">
      <div className="container-lab grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="enter text-xs font-bold uppercase tracking-[0.22em] text-indigo">Practica el cambio</p>
          <h1 className="enter mt-4 text-balance font-display text-[2.1rem] md:mt-5 font-semibold leading-[1.1] tracking-tightest text-ink [animation-delay:60ms] md:text-[2.75rem] xl:text-[2.85rem]">
            Los líderes no cambian escuchando. Cambian <span className="text-indigo">practicando</span>.
          </h1>
          <p className="enter mt-4 max-w-xl text-base leading-relaxed md:mt-6 md:text-lg text-ink/70 [animation-delay:120ms]">
            Entrenamiento y consultoría en agilidad, liderazgo e IA, para empresas y profesionales.
          </p>
          <div className="enter mt-6 flex flex-col gap-3 md:mt-8 [animation-delay:180ms] sm:flex-row">
            <Link href="/empresas" className="btn-primary justify-center">Soy una empresa</Link>
            <Link href="/profesionales" className="btn-ghost justify-center">Soy un profesional</Link>
          </div>
          <p className="enter mt-5 text-sm text-ink/65 [animation-delay:220ms]">
            ¿No sabes por dónde empezar?{" "}
            <a href="#diagnostico" className="font-semibold text-indigo underline underline-offset-4">Haz el Diagnóstico NEXT</a>
          </p>

          <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-ink/10 pt-5 md:mt-10 md:pt-7">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
                <dt className="max-w-[18ch] text-xs text-ink/70 sm:uppercase sm:tracking-[0.08em]">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold tabular-nums text-ink md:text-4xl">
                  <span className="sr-only">{s.value}{s.suffix}</span>
                  <span aria-hidden="true">
                    <span className="count-up" style={{ "--n": s.value } as CSSProperties} />
                    {s.suffix}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <Visual photo={PHOTOS.inicio} className="aspect-[3/2] self-center lg:col-span-6" />
      </div>
    </section>
  );
}
