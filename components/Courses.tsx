import { Reveal, RevealItem, RevealStagger } from "./Reveal";

const COURSES = [
  {
    n: "01",
    title: "Management 3.0 Foundation",
    modality: "Workshop Online",
    dates: "Del 13 al 24 de octubre, 2026",
    schedule: "7pm a 10pm (Perú · Ecuador · Colombia)",
    duration: "18 horas online en vivo · Lunes / miércoles / viernes",
  },
  {
    n: "02",
    title: "Agile Team Leadership",
    modality: "Workshop Online",
    dates: "Del 2 al 13 de noviembre, 2026",
    schedule: "7pm a 10pm (Perú · Ecuador · Colombia)",
    duration: "9 horas online en vivo · Lunes / miércoles / viernes",
  },
  {
    n: "03",
    title: "Agile People Leadership",
    modality: "Workshop Online",
    dates: "Del 30 de noviembre al 11 de diciembre, 2026",
    schedule: "7pm a 10pm (Perú · Ecuador · Colombia)",
    duration: "9 horas online en vivo · Lunes / miércoles / viernes",
  },
  {
    n: "04",
    title: "Agile Change Leadership",
    modality: "Workshop Online",
    dates: "Del 11 al 22 de enero, 2027",
    schedule: "7pm a 10pm (Perú · Ecuador · Colombia)",
    duration: "9 horas online en vivo · Lunes / miércoles / viernes",
  },
  {
    n: "05",
    title: "Liderazgo Ágil con IA",
    modality: "Taller Online",
    dates: "29 de enero, 2027",
    schedule: "8pm a 9:30pm (Perú · Ecuador · Colombia)",
    duration: "1.5 horas online en vivo",
  },
  {
    n: "06",
    title: "Agile Co-Creation Leadership",
    modality: "Workshop Online",
    dates: "Del 15 al 26 de febrero, 2027",
    schedule: "7pm a 10pm (Perú · Ecuador · Colombia)",
    duration: "9 horas online en vivo · Lunes / miércoles / viernes",
  },
];

export default function Courses() {
  return (
    <section id="cursos" className="bg-paper py-28 md:py-36">
      <div className="container-lab">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="section-label">Próximos workshops oficiales</span>
            <h2 className="mt-6 max-w-xl text-balance font-display text-3xl font-light leading-tight text-ink md:text-4xl">
              Next Idea Lab. Training &amp; Consultancy
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              Cupos limitados por cohorte para garantizar una experiencia
              vivencial y cercana con cada participante.
            </p>
          </Reveal>
        </div>

        <RevealStagger className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c) => (
            <RevealItem
              key={c.n}
              className="card-hover flex flex-col justify-between rounded-sm border border-ink/10 bg-white p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm text-indigo">{c.n}</span>
                  <span className="rounded-full border border-ink/15 px-3 py-1 text-[11px] uppercase tracking-[0.08em] text-ink/50">
                    {c.modality}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-normal text-ink md:text-[1.4rem]">
                  {c.title}
                </h3>
                <div className="mt-4 flex flex-col gap-1.5 text-sm text-ink/60">
                  <span>{c.dates}</span>
                  <span>{c.schedule}</span>
                  <span className="text-ink/40">{c.duration}</span>
                </div>
              </div>
              <a
                href="#contacto"
                className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink underline decoration-mint decoration-2 underline-offset-4 transition-all hover:gap-3"
              >
                Reservar cupo
              </a>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
