import { Reveal } from "./Reveal";
import LeadForm from "./LeadForm";
import Email from "./Email";
import { SITE, whatsappLink } from "@/lib/site";
import type { Audience } from "@/lib/content";

export default function LeadSection({
  audience = "empresa",
  interest = "",
  title = "Cuéntanos tu reto y recibe una propuesta a medida.",
  enroll = false,
}: {
  audience?: Audience;
  interest?: string;
  title?: string;
  /** Cursos y certificaciones: se habla de inscripción, no de propuesta. */
  enroll?: boolean;
}) {
  const steps = enroll
    ? ["Nos dejas tus datos y la certificación que te interesa.", "Te respondemos con los detalles y cómo inscribirte.", "Confirmas tu inscripción y empiezas."]
    : ["Nos dejas tus datos y tu interés.", "Conversamos para nombrar tu reto.", "Recibes una propuesta a tu medida."];

  return (
    <section id="contacto" className="scroll-mt-20 bg-paper py-12 md:py-20">
      <div className="container-lab grid gap-7 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <span className="section-label">Entra al laboratorio</span>
          <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-[1.15] text-ink md:mt-6 md:leading-[1.1] md:text-[2.8rem]">{title}</h2>
          <ol className="mt-10 hidden flex-col gap-5 border-t border-ink/10 pt-8 md:flex">
            {steps.map((s, i) => (
              <li key={s} className="flex items-baseline gap-4 text-base text-ink/75">
                <span className="font-display font-semibold text-indigo">0{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-wrap gap-3 empty:hidden md:mt-10">
            {SITE.whatsapp && (
              <a href={whatsappLink(enroll ? "Hola, quiero inscribirme en una certificación." : "Hola, quiero solicitar una propuesta.")} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Escribir por WhatsApp
              </a>
            )}
            {SITE.agendaUrl && (
              <a href={SITE.agendaUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Agendar una reunión
              </a>
            )}
          </div>
          <p className="mt-4 text-sm text-ink/60 md:mt-6">
            O escríbenos a{" "}
            <a href={`mailto:${SITE.email}`} className="inline-block py-2 font-semibold text-ink underline decoration-mint decoration-2 underline-offset-4">
              <Email />
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <LeadForm audience={audience} interest={interest} enroll={enroll} />
        </Reveal>
      </div>
    </section>
  );
}
