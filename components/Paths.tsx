import Link from "next/link";
import { RevealItem, RevealStagger } from "./Reveal";

const PATHS = [
  {
    href: "/empresas",
    tag: "Para empresas",
    title: "Convierte la estrategia en prácticas que tu equipo sí usa",
    points: ["Programas de entrenamiento a medida", "Consultoría de transformación ágil y cultural", "Coaching y mentoría para equipos"],
    cta: "Ver soluciones para empresas",
    dark: true,
  },
  {
    href: "/profesionales",
    tag: "Para profesionales",
    title: "Practica hoy las conversaciones que liderarás mañana",
    points: ["Workshops en línea y en vivo", "Certificaciones Management 3.0 y Certiprof", "Coaching ejecutivo", "Mentorías individuales"],
    cta: "Ver soluciones para profesionales",
    dark: false,
  },
];

export default function Paths() {
  return (
    <section aria-label="Elige tu camino" className="bg-white pb-12 pt-4 md:pb-20 md:pt-6">
      <RevealStagger className="container-lab grid gap-3 md:grid-cols-2 md:gap-6">
        {PATHS.map((p) => (
          <RevealItem key={p.href} className="h-full">
            <Link
              href={p.href}
              className={`card-hover group flex h-full flex-col rounded-2xl border p-5 md:p-10 ${p.dark ? "border-ink bg-ink text-white" : "border-ink/10 bg-white text-ink hover:border-indigo"}`}
            >
              <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${p.dark ? "text-mint" : "text-indigo"}`}>{p.tag}</span>
              <h2 className="mt-3 text-balance font-display text-xl md:mt-5 font-semibold md:text-3xl leading-tight">{p.title}</h2>
              <ul className={`mt-4 flex flex-col gap-2 text-sm md:mt-8 md:gap-3 md:text-base ${p.dark ? "text-white/75" : "text-ink/70"}`}>
                {p.points.map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 md:mt-2.5 flex-shrink-0 rounded-full bg-mint" />
                    {t}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold md:mt-10">
                {p.cta}
                <span aria-hidden="true" className="transition-transform duration-150 ease-out-strong group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}
