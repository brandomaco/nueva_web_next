import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import LeadSection from "@/components/LeadSection";
import InquiryLink from "@/components/InquiryLink";
import { Reveal } from "@/components/Reveal";
import Delegation from "@/components/Delegation";
import TrainerCredit from "@/components/TrainerCredit";
import { COURSES, isPast } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) return {};
  return { title: course.title, description: course.summary, alternates: { canonical: `/cursos/${slug}` } };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) notFound();

  const prefill = { audience: "profesional" as const, interest: course.title };
  const facts = [
    ["Fechas", isPast(course) ? "Nueva fecha por confirmar" : course.dates],
    ["Horario", course.schedule],
    ["Duración", course.duration],
    ["Modalidad", course.modality],
    ["Certificado que recibes", course.title],
  ];

  return (
    <>
      <PageHero badge={course.badge ? { src: `/images/partners/${course.badge}.png`, alt: `Insignia de Management 3.0: ${course.title}` } : undefined} back={{ href: "/cursos", label: "Todas las certificaciones" }} eyebrow={course.modality} title={course.title} text={course.summary}>
        <InquiryLink prefill={prefill} className="btn-light justify-center">Contáctanos</InquiryLink>
      </PageHero>

      <section className="bg-white py-12 md:py-28">
        <div className="container-lab grid gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-10 md:gap-14 lg:col-span-7">
            {[
              ["Qué vas a lograr", course.outcomes],
              ["Es para ti si eres", course.forWho],
            ].map(([title, items]) => (
              <Reveal key={title as string}>
                <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">{title}</h2>
                <ul className="mt-4 flex flex-col md:mt-6">
                  {(items as string[]).map((t) => (
                    <li key={t} className="flex items-start gap-4 border-b border-ink/10 py-3 text-base text-ink/80 first:border-t md:py-4 md:text-lg">
                      <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <p className="text-base text-ink/70">Escríbenos y te enviamos el temario detallado.</p>
          </div>

          <aside className="order-first lg:order-none lg:col-span-5">
            <div className="rounded-xl border border-ink/10 bg-paper p-6 md:p-8 lg:sticky lg:top-28">
              <dl className="grid grid-cols-2 gap-4 lg:flex lg:flex-col lg:gap-5">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/55">{k}</dt>
                    <dd className="mt-1 text-sm text-ink md:text-base">{v}</dd>
                  </div>
                ))}
              </dl>
              <TrainerCredit label="La dicta" />
              <InquiryLink prefill={prefill} className="btn-primary mt-6 w-full justify-center">Contáctanos</InquiryLink>
            </div>
          </aside>
        </div>
      </section>

      {course.slug === "management-3-0-foundation" && <Delegation interest={course.title} />}

      <LeadSection enroll audience="profesional" interest={course.title} title={`Solicita tu lugar en ${course.title}.`} />
    </>
  );
}
