import { Reveal } from "./Reveal";

export default function Faq({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <section className={`py-12 md:py-20 ${dark ? "bg-indigo" : "bg-white"}`}>
      <div className="container-lab grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <span className={`section-label ${dark ? "!text-mint" : ""}`}>Preguntas frecuentes</span>
          <h2 className={`mt-6 font-display text-3xl font-semibold leading-tight ${dark ? "text-white" : "text-ink"}`}>Antes de escribirnos</h2>
        </Reveal>
        <div className="lg:col-span-8">
          {items.map((i) => (
            <details key={i.q} className={`group border-b first:border-t ${dark ? "border-white/25" : "border-ink/10"}`}>
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium [&::-webkit-details-marker]:hidden ${dark ? "text-white" : "text-ink"}`}>
                {i.q}
                <span aria-hidden="true" className={`text-2xl font-light transition-transform duration-200 ease-out-strong group-open:rotate-45 ${dark ? "text-mint" : "text-indigo"}`}>+</span>
              </summary>
              <p className={`max-w-2xl pb-6 text-base leading-relaxed ${dark ? "text-white/85" : "text-ink/70"}`}>{i.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
