import { Reveal } from "./Reveal";
import MobileMore from "./MobileMore";
import type { CertificationInfo } from "@/lib/content";

const h2 = "text-balance font-display text-2xl md:text-3xl font-semibold leading-tight text-ink";

export default function CertificationDetail({ info }: { info: CertificationInfo }) {
  return (
    <>
      <section className="bg-paper py-12 md:py-20">
        <div className="container-lab">
          <Reveal>
            <span className="section-label">{info.name}</span>
            <h2 className={`mt-5 ${h2}`}>¿Por qué certificarte hoy?</h2>
          </Reveal>
          <Reveal className="mt-8">
            <ul className="grid gap-3 md:grid-cols-3 md:gap-4">
              {info.reasons.map(([title, text]) => (
                <li key={title} className="rounded-xl border border-ink/10 bg-white p-4 md:p-6">
                  <h3 className="font-display text-lg font-semibold leading-snug text-ink">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="mt-8">
            <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
              {info.highlights.map(([title, text]) => (
                <li key={title} className="border-t-2 border-indigo pt-4">
                  <p className="font-display text-base font-semibold text-ink">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-12 md:py-20">
        <div className="container-lab">
          <Reveal>
            <h2 className={h2}>Contenido de la certificación</h2>
          </Reveal>
          <Reveal className="mt-8">
            <ol>
              {info.modules.map((m, i) => (
                <li key={m.title} className="grid gap-1 border-b border-ink/10 py-4 first:border-t md:gap-4 md:py-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo">Módulo {i + 1}</span>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink">{m.title}</h3>
                  </div>
                  <div className="lg:col-span-8">
                    <MobileMore label={`Ver ${m.topics.length} temas`}>
                      <ul className="flex flex-wrap content-start gap-2">
                        {m.topics.map((t) => (
                          <li key={t} className="rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-sm text-ink/80">{t}</li>
                        ))}
                      </ul>
                    </MobileMore>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-12 md:py-20">
        <div className="container-lab grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className={h2}>El examen</h2>
            <p className="mt-4 text-base text-ink/70">Tendrás acceso al material oficial de la certificación en nuestra plataforma e-learning.</p>
            <dl className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:gap-4">
              {info.exam.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse rounded-xl border border-ink/10 bg-white p-4 md:p-6">
                  <dt className="mt-1 text-sm text-ink/70">{label}</dt>
                  <dd className="font-display text-3xl font-semibold text-indigo md:text-4xl">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className={h2}>Cómo certificarte a tu ritmo</h2>
            <ol className="mt-8">
              {info.steps.map(([title, text], i) => (
                <li key={title} className="flex gap-5 border-b border-ink/10 py-5 first:border-t">
                  <span className="font-display text-2xl font-semibold text-indigo">{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-ink">{title}</h3>
                    <p className="mt-1 break-words text-sm leading-relaxed text-ink/70">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  );
}
