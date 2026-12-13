import Image from "next/image";
import { Reveal } from "./Reveal";
import ImageReveal from "./ImageReveal";
import MobileMore from "./MobileMore";

// Tomado de brandomaco.com
const CREDENTIALS = [
  ["Management 3.0", "Facilitator y Practitioner oficial."],
  ["Certiprof", "Trainer oficial y creador de la certificación Kaizen CIP."],
  ["Barrett Values Centre", "Consultor certificado en cultura organizacional desde 2020."],
  ["Speaker internacional", "Jornadas Ágiles Latinoamericanas, Scrum Day Perú y Regional Scrum Gathering, entre otros."],
  ["Docencia", "Pregrado, posgrado y escuelas de negocio."],
  ["Podcast", "Host de Conexiones con Brando."],
];

export default function Trainer() {
  return (
    <section id="trainer" className="scroll-mt-20 bg-white py-12 md:py-20">
      <div className="container-lab">
        <Reveal>
          <span className="section-label">Con nuestro trainer</span>
        </Reveal>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ImageReveal>
            <div className="relative overflow-hidden rounded-xl bg-ink">
              <Image
                src="/images/brando-maco.jpg"
                alt="Brando Maco, Lean Agile Coach Senior y trainer en Next Idea Lab"
                width={1402}
                height={1122}
                className="h-full w-full object-cover grayscale-[15%] transition-[filter] duration-300 ease-out-strong hover:grayscale-0"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent p-8 pt-24">
                <p className="font-display font-semibold text-2xl text-white">Brando Maco</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-mint">
                  Lean Agile Coach Senior · Trainer · Consultor
                </p>
              </div>
            </div>
            </ImageReveal>
          </div>

          <Reveal delay={0.25} className="flex flex-col justify-center lg:col-span-6">
            <h2 className="text-balance font-display text-3xl font-semibold leading-tight text-ink md:text-[2.6rem]">
              Practicas con quien trae experiencia de campo, no solo teoría.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/65">
              En el mundo de la agilidad desde 2012. Acompaña a líderes y organizaciones a convertir sus desafíos
              estratégicos en resultados, fortaleciendo el liderazgo y la cultura, con agilidad e Inteligencia Artificial.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="https://brandomaco.com/" target="_blank" rel="noopener noreferrer" className="btn-primary">
                Visitar brandomaco.com <span aria-hidden="true">↗</span>
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <MobileMore label="Ver su trayectoria">
          <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {CREDENTIALS.map(([title, text]) => (
              <div key={title} className="border-t-2 border-indigo pt-3">
                <dt className="font-display text-sm font-semibold text-ink">{title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink/70">{text}</dd>
              </div>
            ))}
          </dl>
          </MobileMore>
        </Reveal>
      </div>
    </section>
  );
}
