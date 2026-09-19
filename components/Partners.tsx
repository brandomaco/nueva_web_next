import { Reveal } from "./Reveal";

export default function Partners() {
  return (
    <section id="partners" className="bg-white py-28 md:py-36">
      <div className="container-lab">
        <Reveal>
          <span className="section-label">Somos partner de</span>
          <h2 className="mt-6 max-w-2xl text-balance font-display text-3xl font-light leading-tight text-ink md:text-4xl">
            Certificaciones internacionales respaldadas por Certiprof.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/60">
            Desde 2019 somos partner oficial de Certiprof, certificadora
            internacional que ha transformado las carreras de más de un millón de
            profesionales, brindando más de 15 certificaciones especializadas en
            liderazgo, agilidad e innovación.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.1} className="card-hover flex flex-col justify-between rounded-sm border border-ink/10 bg-paper p-10 md:p-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo">
                Certificación internacional
              </span>
              <h3 className="mt-4 font-display text-2xl font-normal text-ink md:text-[1.75rem]">
                Kaizen Continuous Improvement Professional
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink/60">
                Certificación propia avalada por Certiprof, desplegada en su
                plataforma educativa digital, que potencia tu liderazgo para
                transformar problemas reales y generar mejoras sostenibles en
                cualquier organización.
              </p>
            </div>
            <a
              href="#contacto"
              className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink underline decoration-mint decoration-2 underline-offset-4 transition-all hover:gap-3"
            >
              Quiero más información
            </a>
          </Reveal>

          <Reveal delay={0.2} className="card-hover flex flex-col justify-between rounded-sm border border-ink/10 bg-paper p-10 md:p-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo">
                Workshops oficiales
              </span>
              <h3 className="mt-4 font-display text-2xl font-normal text-ink md:text-[1.75rem]">
                Management 3.0
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink/60">
                Brindamos los workshops oficiales de Management 3.0, una nueva
                forma de liderar y gestionar organizaciones en donde las personas
                son lo más importante.
              </p>
            </div>
            <a
              href="#contacto"
              className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink underline decoration-mint decoration-2 underline-offset-4 transition-all hover:gap-3"
            >
              Ver próximos workshops
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.3} className="mt-16 border-t border-ink/10 pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/40">
            Certiprof Test Center
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/60">
            Plataforma profesional de Certiprof donde creamos nuestras propias
            certificaciones internacionales en línea, de forma segura y flexible,
            con acceso a insignias digitales oficiales a través de Credly. Test
            Center automatiza todo el proceso de evaluación, brindando una
            experiencia eficiente y confiable para administradores, estudiantes
            y colaboradores.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
