import InquiryLink from "./InquiryLink";
import { Reveal, RevealItem, RevealStagger } from "./Reveal";
import type { Audience } from "@/lib/content";

// Violeta y tinta en damero, con el turquesa como acento: [fondo, texto, texto secundario, etiqueta, enlace]
const VIOLET = ["border-indigo bg-indigo", "text-white", "text-white/90", "border-white/40 text-white/90", "text-mint"];
const INK = ["border-ink bg-ink", "text-white", "text-white/80", "border-white/30 text-white/80", "text-mint"];
const TONES = [VIOLET, INK, INK, VIOLET];
const PLAIN = ["border-ink/10 bg-white", "text-ink", "text-ink/70", "border-ink/15 text-ink/60", "text-indigo"];

export default function ServiceList({
  label,
  title,
  services,
  audience,
  colorful = false,
}: {
  label: string;
  title: string;
  services: { title: string; modality: string; text: string }[];
  audience: Audience;
  colorful?: boolean;
}) {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="container-lab">
        <Reveal>
          <span className="section-label">{label}</span>
          <h2 className="mt-6 max-w-xl text-balance font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">{title}</h2>
        </Reveal>
        <RevealStagger className={`mt-8 grid gap-3 md:mt-10 md:gap-6 ${services.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {services.map((s, i) => {
            const [card, heading, body, tag, link] = colorful ? TONES[i % TONES.length] : PLAIN;
            return (
              <RevealItem key={s.title} className="h-full">
                <article className={`card-hover group flex h-full flex-col items-start rounded-xl border p-5 md:p-8 ${card}`}>
                  <span className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.06em] ${tag}`}>{s.modality}</span>
                  <h3 className={`mt-3 font-display text-xl md:mt-5 md:text-2xl font-semibold ${heading}`}>{s.title}</h3>
                  <p className={`mt-2 flex-1 text-sm md:mt-3 leading-relaxed ${body}`}>{s.text}</p>
                  <InquiryLink prefill={{ audience, interest: s.title }} className={`mt-2 inline-flex min-h-[44px] md:mt-6 items-center gap-2 text-sm font-semibold ${link}`}>
                    Contáctanos
                    <span aria-hidden="true" className="transition-transform duration-150 ease-out-strong group-hover:translate-x-1">→</span>
                  </InquiryLink>
                </article>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
