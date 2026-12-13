import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LeadSection from "@/components/LeadSection";
import InquiryLink from "@/components/InquiryLink";
import CertificationDetail from "@/components/CertificationDetail";
import { Reveal } from "@/components/Reveal";
import TrainerCredit from "@/components/TrainerCredit";
import { KAIZEN_CIP } from "@/lib/content";

export const metadata: Metadata = {
  title: "Certificación Kaizen Continuous Improvement Professional",
  description: KAIZEN_CIP.summary,
  alternates: { canonical: "/certificacionkaizen" },
};

const prefill = { audience: "profesional" as const, interest: "Certificación Kaizen CIP" };

export default function CertificacionKaizen() {
  return (
    <>
      <PageHero badge={{ src: KAIZEN_CIP.badge, alt: `Insignia ${KAIZEN_CIP.name}` }} back={{ href: "/cursos", label: "Certificaciones" }} eyebrow="Certificación internacional · Desarrollada por Next Idea Lab" title={KAIZEN_CIP.name} text={KAIZEN_CIP.summary}>
        <InquiryLink prefill={prefill} className="btn-light justify-center">Contáctanos</InquiryLink>
        <a href="https://testcenter.certiprof.com/pages/next-idea-lab" target="_blank" rel="noopener noreferrer" className="btn-outline-light justify-center">
          Ver en Certiprof <span aria-hidden="true">↗</span>
          <span className="sr-only">(se abre en otra pestaña)</span>
        </a>
      </PageHero>

      <section className="bg-white py-12 md:py-28">
        <div className="container-lab grid gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-10 md:gap-14 lg:col-span-7">
            {[
              { title: "Qué vas a lograr", items: KAIZEN_CIP.outcomes },
              { title: "Es para ti si eres", items: KAIZEN_CIP.forWho },
            ].map(({ title, items }) => (
              <Reveal key={title}>
                <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">{title}</h2>
                <ul className="mt-4 flex flex-col md:mt-6">
                  {items.map((t) => (
                    <li key={t} className="flex items-start gap-4 border-b border-ink/10 py-3 text-base text-ink/80 first:border-t md:py-4 md:text-lg">
                      <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <aside className="order-first lg:order-none lg:col-span-5">
            <div className="rounded-xl border border-ink/10 bg-paper p-6 md:p-8 lg:sticky lg:top-28">
              <dl className="grid grid-cols-2 gap-4 lg:flex lg:flex-col lg:gap-5">
                {[
                  ["Desarrollada por", "Next Idea Lab"],
                  ["Avalada por", "Certiprof"],
                  ["Modalidad", "En línea, a tu ritmo"],
                  ["Certificado que recibes", KAIZEN_CIP.name],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/55">{k}</dt>
                    <dd className="mt-1 text-sm text-ink md:text-base">{v}</dd>
                  </div>
                ))}
              </dl>
              <TrainerCredit label="La crea y la dicta" />
              <InquiryLink prefill={prefill} className="btn-primary mt-6 w-full justify-center">Contáctanos</InquiryLink>
            </div>
          </aside>
        </div>
      </section>

      <CertificationDetail info={KAIZEN_CIP} />

      <LeadSection enroll audience="profesional" interest="Certificación Kaizen CIP" title="Solicita tu certificación Kaizen." />
    </>
  );
}
