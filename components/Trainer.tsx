import Image from "next/image";
import { Reveal } from "./Reveal";

export default function Trainer() {
  return (
    <section id="trainer" className="bg-sand py-28 md:py-36">
      <div className="container-lab">
        <Reveal>
          <span className="section-label">Con nuestro trainer</span>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-sm bg-ink">
              <Image
                src="/images/brando-maco.jpg"
                alt="Brando Maco, Agile Coach Senior & Trainer en Next Idea Lab"
                width={900}
                height={1080}
                className="h-full w-full object-cover grayscale-[15%] transition-all duration-700 hover:grayscale-0"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent p-8 pt-24">
                <p className="font-display text-2xl text-white">Brando Maco</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-mint">
                  Agile Coach Senior &amp; Trainer
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25} className="flex flex-col justify-center lg:col-span-7">
            <h2 className="text-balance font-display text-3xl font-light leading-tight text-ink md:text-[2.6rem]">
              Transformando el liderazgo con experiencia de campo, no solo teoría.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/65">
              Agile Coach Senior con trayectoria formando líderes y equipos en
              organizaciones de distintas industrias. Facilitador y Practitioner
              certificado de Management 3.0, lleva a cada entrenamiento un enfoque
              vivencial, riguroso y profundamente humano.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {["Agile Coach Senior & Trainer", "M3.0 Facilitator & Practitioner", "Kaizen CIP"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-indigo/20 bg-indigo/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.06em] text-indigo"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <div className="mt-10 flex items-center gap-4 border-t border-ink/10 pt-8">
              <span className="text-sm text-ink/50">Sígueme:</span>
              <a
                href="https://www.instagram.com/brandomaco"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-ink underline decoration-mint decoration-2 underline-offset-4 hover:text-indigo"
              >
                @brandomaco
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
