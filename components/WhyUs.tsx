import { Reveal, RevealItem, RevealStagger } from "./Reveal";

const REASONS = [
  "Diseñamos estrategias a medida para tus retos únicos de crecimiento.",
  "Usamos prácticas ágiles para la entrega de valor en nuestros servicios.",
  "Nos enfocamos en resultados tangibles y sostenibles.",
  "Conectamos personas y equipos con sus objetivos para lograr un cambio profundo.",
  "Redefinimos cómo las organizaciones lideran y progresan.",
];

export default function WhyUs() {
  return (
    <section className="bg-indigo-950 py-28 text-white md:py-36">
      <div className="container-lab grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <span className="section-label text-white/60 before:bg-mint">
            ¿Por qué trabajar con nosotros?
          </span>
          <h2 className="mt-6 text-balance font-display text-3xl font-light leading-tight md:text-4xl">
            Redefinimos cómo las organizaciones navegan y lideran el cambio.
          </h2>
        </Reveal>

        <RevealStagger className="lg:col-span-7">
          {REASONS.map((r, i) => (
            <RevealItem
              key={r}
              className="flex items-start gap-6 border-b border-white/10 py-6 first:border-t"
            >
              <span className="font-display text-sm text-mint">0{i + 1}</span>
              <p className="text-lg font-light leading-snug text-white/85">{r}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
