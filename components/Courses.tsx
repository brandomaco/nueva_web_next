import Image from "next/image";
import Link from "next/link";
import { Reveal, RevealItem, RevealStagger } from "./Reveal";
import CourseExplorer from "./CourseExplorer";
import UpcomingCertifications from "./UpcomingCertifications";
import XMark from "./XMark";
import { COURSES, isPast, type Course } from "@/lib/content";

function Mark({ course, className }: { course: Course; className: string }) {
  return course.badge ? (
    <Image src={`/images/partners/${course.badge}.png`} alt="Insignia oficial de Management 3.0" width={300} height={270} className={`h-auto flex-shrink-0 ${className}`} />
  ) : (
    <span role="img" aria-label="Next Idea Lab" className={`flex aspect-square flex-shrink-0 items-center justify-center rounded-2xl bg-indigo ${className}`}>
      <XMark className="h-3/5 w-3/5 text-white" right="#00FFD9" />
    </span>
  );
}

const when = (c: Course) => (isPast(c) ? "Nueva fecha por confirmar" : c.dates);

export default function Courses({ limit, page = false }: { limit?: number; page?: boolean }) {
  // Primero los que están por venir
  const list = [...COURSES].sort((a, b) => Number(isPast(a)) - Number(isPast(b)) || a.endDate.localeCompare(b.endDate)).slice(0, limit);

  return (
    <section id="cursos" className="scroll-mt-20 bg-white py-12 md:py-20">
      <div className="container-lab">
        <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          {page ? (
            <h2 className="flex flex-wrap items-center gap-x-4 gap-y-3 font-display text-2xl font-semibold text-ink md:text-3xl">
              Certificaciones Management 3.0
              <Image src="/images/partners/management30.png" alt="Management 3.0" width={193} height={158} className="h-14 w-auto" />
            </h2>
          ) : (
            <>
              <div>
                <span className="section-label">Próximas fechas</span>
                <h2 className="mt-5 max-w-xl text-balance font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">Practica en vivo, en línea y con casos reales.</h2>
              </div>
              <Link href="/cursos" className="btn-ghost self-start md:self-auto">Ver todas las certificaciones</Link>
            </>
          )}
        </Reveal>

        {page ? (
          <CourseExplorer
            items={list.map((c) => ({
              slug: c.slug,
              title: c.title,
              dates: c.dates,
              past: isPast(c),
              card: (
                <Link href={`/cursos/${c.slug}`} className="card-hover group grid h-full grid-cols-[4.5rem_1fr] content-center items-center gap-x-4 rounded-xl border border-ink/10 bg-paper p-4 hover:border-indigo md:flex md:flex-col md:items-stretch md:p-8">
                  <div className="row-span-3 md:flex md:h-24 md:items-start md:justify-between md:gap-3">
                    <span className="hidden whitespace-nowrap rounded-full border border-ink/15 px-3 py-1 text-xs uppercase tracking-[0.06em] text-ink/70 md:inline">{c.modality}</span>
                    <Mark course={c} className={c.badge ? "w-[4.5rem] md:-mr-2 md:-mt-3 md:w-28" : "w-16 md:w-20"} />
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-ink md:mt-3 md:text-[1.4rem]">{c.title}</h3>
                  <p className="mt-3 hidden flex-1 text-sm leading-relaxed text-ink/70 md:block">{c.summary}</p>
                  <p className="mt-1 text-sm text-ink/70 md:mt-6 md:border-t md:border-ink/10 md:pt-4 md:font-semibold md:text-ink">{when(c)}</p>
                  <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-indigo md:mt-4">
                    Ver certificación
                    <span aria-hidden="true" className="transition-transform duration-150 ease-out-strong group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              ),
            }))}
          />
        ) : (
          <RevealStagger className="mt-8 grid gap-3 lg:grid-cols-3">
            {list.map((c) => (
              <RevealItem key={c.slug} className="h-full">
                <Link href={`/cursos/${c.slug}`} className="card-hover group flex h-full items-center gap-4 rounded-xl border border-ink/10 bg-paper p-4 hover:border-indigo">
                  <Mark course={c} className="w-16" />
                  <span className="flex-1">
                    <span className="block font-display text-base font-semibold leading-snug text-ink">{c.title}</span>
                    <span className="mt-1 block text-sm text-ink/70">{when(c)}</span>
                  </span>
                  <span aria-hidden="true" className="text-indigo transition-transform duration-150 ease-out-strong group-hover:translate-x-1">→</span>
                </Link>
              </RevealItem>
            ))}
          </RevealStagger>
        )}

        {page && <UpcomingCertifications />}
      </div>
    </section>
  );
}
