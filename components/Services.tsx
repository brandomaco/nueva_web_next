import { Reveal, RevealItem, RevealStagger } from "./Reveal";

const SERVICES = [
  {
    n: "01",
    title: "Entrenamientos para Empresas",
    modality: "Virtual / Presencial",
    text: "Programas a medida para desarrollar competencias ágiles y de liderazgo en tu organización.",
  },
  {
    n: "02",
    title: "Entrenamientos al Público en General",
    modality: "Virtual",
    text: "Formación abierta con certificación internacional para profesionales independientes.",
  },
  {
    n: "03",
    title: "Mentorías Grupales",
    modality: "Virtual / Presencial",
    text: "Acompañamiento colaborativo para equipos que buscan acelerar su curva de aprendizaje.",
  },
  {
    n: "04",
    title: "Mentorías Individuales",
    modality: "Virtual / Presencial",
    text: "Sesiones personalizadas de desarrollo profesional con foco en objetivos concretos.",
  },
  {
    n: "05",
    title: "Consultorías",
    modality: "Virtual / Presencial",
    text: "Diagnóstico y diseño de estrategias de transformación ágil y cultural end-to-end.",
  },
  {
    n: "06",
    title: "Coaching de Equipos",
    modality: "Virtual / Presencial",
    text: "Fortalecimiento del desempeño colectivo, la confianza y la seguridad psicológica.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="bg-sand py-28 md:py-36">
      <div className="container-lab">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="section-label">Nuestros servicios</span>
            <h2 className="mt-6 max-w-xl text-balance font-display text-3xl font-light leading-tight text-ink md:text-4xl">
              Un portafolio integral para cada etapa de la transformación.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              Desde formaciones abiertas hasta consultorías estratégicas: diseñamos
              el formato correcto para el reto correcto.
            </p>
          </Reveal>
        </div>

        <RevealStagger className="mt-16 grid border-t border-ink/10 md:grid-cols-2">
          {SERVICES.map((s) => (
            <RevealItem
              key={s.n}
              className="card-hover group border-b border-ink/10 py-10 pr-6 md:odd:border-r md:odd:pr-12 md:even:pl-12"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-sm text-indigo">{s.n}</span>
                <span className="rounded-full border border-ink/15 px-3 py-1 text-[11px] uppercase tracking-[0.08em] text-ink/50">
                  {s.modality}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-normal text-ink transition-colors group-hover:text-indigo md:text-[1.7rem]">
                {s.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60">
                {s.text}
              </p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
