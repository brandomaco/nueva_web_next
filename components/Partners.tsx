import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import MobileMore from "./MobileMore";

// Basado en los criterios de la credencial CPLS (Credly) y en la web anterior
const ALLIANCE = [
  ["Contenido oficial", "Material oficial de Certiprof y de Management 3.0, enriquecido con práctica."],
  ["Certificación internacional", "Con Certiprof rindes un examen en línea; con Management 3.0 te certificas participando en la formación."],
  ["Insignia digital", "Al certificarte recibes tu insignia, de Certiprof o de Management 3.0, para compartir en tu perfil."],
];

/** Dos espacios: Certiprof y Management 3.0. Kaizen se detalla solo en /cursos. */
export default function Partners() {
  return (
    <section id="partners" className="bg-white py-12 md:py-20">
      <div className="container-lab">
        <Reveal>
          <span className="section-label">Certificaciones</span>
          <h2 className="mt-5 max-w-xl text-balance font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">
            Certificaciones con Certiprof y Management 3.0.
          </h2>
        </Reveal>

        <Reveal className="mt-10">
          <div className="border-y border-ink/10 md:border-0">
            <MobileMore label="Qué significa este respaldo para ti">
              <h3 className="hidden md:block font-display text-xl font-semibold text-ink">Qué significa este respaldo para ti</h3>
              <ul className="mt-5 grid gap-x-6 gap-y-6 sm:grid-cols-3">
                {ALLIANCE.map(([title, text]) => (
                  <li key={title} className="border-t-2 border-indigo pt-4">
                    <p className="font-display text-base font-semibold text-ink">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
                  </li>
                ))}
              </ul>
            </MobileMore>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.1} className="flex flex-col justify-between rounded-xl p-5 md:p-10 border border-indigo/30 bg-indigo/5">
            <div>
              <div className="mb-4 flex h-24 items-center justify-between gap-4 md:mb-6 md:h-32">
                <Image src="/images/partners/certiprof.png" alt="Logo de Certiprof" width={480} height={91} className="h-9 w-auto md:h-11" />
                <a
                  href="https://www.credly.com/badges/778b7475-a07b-4ae7-89cd-988344082112"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 rounded-lg transition-transform duration-150 ease-out-strong hover:-translate-y-0.5 active:scale-95"
                >
                  <Image src="/images/partners/certiprof-cpls.png" alt="Insignia Certiprof Certified Partner for Learning Solutions 2026. Verificar en Credly (se abre en otra pestaña)" width={340} height={340} className="h-24 w-auto md:h-32" />
                </a>
              </div>
              <h3 className="font-display text-2xl font-semibold text-ink md:text-[1.75rem]">Certiprof</h3>
              <MobileMore label="Más sobre nuestra alianza">
                <p className="mt-4 text-sm leading-relaxed text-ink/70">
                  Somos partner oficial de Certiprof desde 2019 y contamos con su credencial Certified Partner for
                  Learning Solutions (CPLS) 2026, para organizaciones comprometidas con una formación de calidad.
                  Certiprof es una certificadora internacional que ha transformado las carreras de más de un millón de
                  profesionales, con más de 15 certificaciones en liderazgo, agilidad e innovación.
                </p>
              </MobileMore>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-8">
              <Link href="/cursos#certiprof" className="inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-semibold text-ink underline decoration-mint decoration-2 underline-offset-4 transition-colors duration-150 hover:text-indigo">
                Ver próximas fechas
              </Link>
              <a href="https://testcenter.certiprof.com/pages/next-idea-lab" target="_blank" rel="noopener noreferrer" className="btn-primary">
                Ver en Certiprof <span aria-hidden="true">↗</span>
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="flex flex-col justify-between rounded-xl p-5 md:p-10 border border-ink/10 bg-white">
            <div>
              <div className="mb-4 flex h-24 items-center justify-between gap-4 md:mb-6 md:h-32">
                <Image src="/images/partners/management30.png" alt="Logo de Management 3.0" width={193} height={158} className="h-14 w-auto md:h-20" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-ink md:text-[1.75rem]">Management 3.0</h3>
              <MobileMore label="Más sobre Management 3.0">
                <p className="mt-4 text-sm leading-relaxed text-ink/70">
                  Management 3.0 es un enfoque internacional de liderazgo creado por Jurgen Appelo, en el que las
                  personas son lo más importante y la gestión es responsabilidad de todos. Lo llevas a tu equipo con
                  prácticas concretas, como Delegation Poker, Moving Motivators y Kudo Cards, para delegar con
                  claridad, motivar, dar reconocimiento y mejorar la forma de trabajar.
                </p>
              </MobileMore>
            </div>
            <Link href="/cursos#cursos" className="mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-semibold text-ink underline decoration-mint decoration-2 underline-offset-4 transition-colors duration-150 hover:text-indigo md:mt-8">
              Ver próximas fechas
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
