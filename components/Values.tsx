import { Reveal, RevealItem, RevealStagger } from "./Reveal";

const VALUES = [
  {
    n: "01",
    title: "Transformación Evolutiva",
    text: "Transformamos ideas en acción, acción en resultados, y resultados en impacto duradero.",
  },
  {
    n: "02",
    title: "Conexión Humana",
    text: "Fortalecemos vínculos para construir una cultura que inspira y trasciende.",
  },
  {
    n: "03",
    title: "Innovación con Propósito",
    text: "Combinamos ideas audaces con prácticas innovadoras para adaptarnos al cambio y escalar.",
  },
];

export default function Values() {
  return (
    <section className="bg-ink py-28 text-white md:py-36">
      <div className="container-lab">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="section-label text-white/60 before:bg-mint">
              Nuestros valores centrales
            </span>
            <h2 className="mt-6 max-w-xl text-balance font-display text-3xl font-light leading-tight md:text-4xl">
              Definen nuestra identidad y nos inspiran confianza y credibilidad.
            </h2>
          </Reveal>
        </div>

        <RevealStagger className="mt-16 grid gap-px overflow-hidden rounded-[2px] bg-white/10 md:grid-cols-3">
          {VALUES.map((v) => (
            <RevealItem key={v.n} className="card-hover group bg-ink p-10 md:p-12">
              <span className="num-stroke-light font-display text-6xl font-light md:text-7xl">
                {v.n}
              </span>
              <h3 className="mt-8 font-display text-2xl font-normal text-mint">
                {v.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/60">{v.text}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
