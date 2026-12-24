"use client";

import Link from "next/link";
import { ReactNode, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { track } from "@/lib/track";

export type ExplorerItem = { slug: string; title: string; dates: string; past: boolean; card: ReactNode };

// Qué certificación sirve a cada objetivo, según sus temas y para quién es.
const GOALS = [
  { label: "Todas", slugs: null },
  { label: "Liderar mejor a mi equipo", slugs: ["management-3-0-foundation", "agile-team-leadership", "agile-people-leadership"] },
  { label: "Impulsar un cambio", slugs: ["agile-change-leadership", "agile-co-creation-leadership"] },
  { label: "Desarrollar a las personas", slugs: ["agile-people-leadership", "management-3-0-foundation"] },
  { label: "Usar la IA al liderar", slugs: ["liderazgo-agil-con-ia"] },
];

// "Del 9 al 20 de febrero, 2027" → ["9 al 20", "febrero"]
function split(dates: string) {
  const m = dates.match(/(?:Del )?(\d+(?: al \d+)?) de (\p{L}+)/u);
  return m ? [m[1], m[2]] : [dates, ""];
}

/** Línea de tiempo con las próximas fechas y filtro por objetivo. */
export default function CourseExplorer({ items }: { items: ExplorerItem[] }) {
  const [goal, setGoal] = useState(0);
  const [touched, setTouched] = useState(false);
  const fits = (slug: string) => GOALS[goal].slugs?.includes(slug) ?? true;
  const shown = items.filter((i) => fits(i.slug));
  const upcoming = items.filter((i) => !i.past);

  function pick(i: number) {
    if (!touched) track("filtro_certificaciones", "inicio");
    setTouched(true);
    setGoal(i);
  }

  return (
    <div className="mt-7 md:mt-10">
      <div role="group" aria-labelledby="objetivo">
        <p id="objetivo" className="text-base font-medium text-ink md:text-lg">¿Qué quieres lograr?</p>
        <div className="mt-3 flex flex-wrap gap-2 md:gap-3">
          {GOALS.map((g, i) => (
            <button
              key={g.label}
              type="button"
              aria-pressed={goal === i}
              onClick={() => pick(i)}
              className="min-h-[44px] rounded-full border border-ink/20 px-4 text-sm font-semibold text-ink transition-[background-color,border-color,color,transform] duration-150 ease-out-strong hover:border-ink active:scale-[0.97] aria-pressed:border-indigo aria-pressed:bg-indigo aria-pressed:text-white md:px-5"
            >
              {g.label}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{touched ? `${shown.length} ${shown.length === 1 ? "certificación" : "certificaciones"}` : ""}</p>
      </div>

      {upcoming.length > 1 && (
        <ol aria-label="Próximas fechas" className="relative mt-10 hidden md:grid" style={{ gridTemplateColumns: `repeat(${upcoming.length}, minmax(0, 1fr))` }}>
          <span aria-hidden="true" className="absolute inset-x-0 top-[4.35rem] h-0.5 bg-ink/15" />
          {upcoming.map((c, i) => {
            const [days, month] = split(c.dates);
            return (
              <li key={c.slug} className={`transition-opacity duration-200 ${fits(c.slug) ? "" : "opacity-30"}`}>
                <Link href={`/cursos/${c.slug}`} className="group block pr-3">
                  <span className="block h-[3.75rem]">
                    <span className="block text-sm capitalize text-ink/70">{month}</span>
                    <span className="block whitespace-nowrap font-display text-lg font-semibold text-ink lg:text-2xl">{days}</span>
                  </span>
                  <span aria-hidden="true" className={`relative block h-5 w-5 rounded-full border-4 border-white transition-[background-color,transform] duration-200 ease-out-strong ${goal && fits(c.slug) ? "scale-125 bg-indigo" : i === 0 ? "bg-indigo" : "bg-ink/50"} group-hover:bg-indigo`} />
                  <span className="mt-3 block text-sm font-semibold leading-snug text-ink group-hover:text-indigo">{c.title}</span>
                  {i === 0 && <span className="mt-1 block text-sm text-indigo">La más próxima</span>}
                </Link>
              </li>
            );
          })}
        </ol>
      )}

      <ul className="mt-7 grid gap-3 md:mt-10 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((c) => (
            <motion.li key={c.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.12 } }} transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }} className="h-full">
              {c.card}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
