import { CASES } from "@/lib/content";
import { Reveal } from "./Reveal";

/** Casos de éxito: no se muestra hasta que haya casos reales en lib/content.ts */
export default function Proof() {
  if (!CASES.length) return null;
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="container-lab">
        <Reveal>
          <span className="section-label">Resultados</span>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CASES.map((c) => (
            <article key={c.company + c.challenge} className="rounded-xl border border-ink/10 bg-paper p-8">
              <h3 className="font-display font-semibold text-xl text-ink">{c.company}</h3>
              <dl className="mt-4 flex flex-col gap-3 text-sm text-ink/70">
                <div><dt className="font-semibold text-ink">Reto</dt><dd>{c.challenge}</dd></div>
                <div><dt className="font-semibold text-ink">Solución</dt><dd>{c.solution}</dd></div>
                <div><dt className="font-semibold text-ink">Resultado</dt><dd>{c.result}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
