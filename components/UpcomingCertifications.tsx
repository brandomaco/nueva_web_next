import Image from "next/image";
import { Reveal } from "./Reveal";
import InquiryLink from "./InquiryLink";
import { AT_YOUR_PACE, CERTIFICATIONS } from "@/lib/content";

export default function UpcomingCertifications() {
  return (
    <div id="certiprof" className="scroll-mt-24">
    <Reveal className="mt-12 md:mt-14">
      <h2 className="flex flex-wrap items-center gap-x-4 gap-y-3 font-display text-2xl font-semibold text-ink md:text-3xl">
        Próximas certificaciones
        <Image src="/images/partners/certiprof.png" alt="Certiprof" width={480} height={91} className="h-8 w-auto md:h-9" />
      </h2>
      <p className="mt-3 text-base text-ink/70">En línea, con fechas por confirmar. Escríbenos y te avisamos.</p>

      <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {CERTIFICATIONS.map((c) => (
          <li key={c.name} id={c.badge} className="h-full scroll-mt-24">
            <InquiryLink prefill={{ audience: "profesional", interest: c.name, message: `Quiero conocer las fechas de la certificación ${c.name}.` }} className="group grid h-full grid-cols-[4rem_1fr] content-start gap-x-4 gap-y-2 rounded-xl border border-ink/10 bg-paper p-4 transition-colors duration-150 hover:border-indigo sm:flex sm:flex-col sm:items-center sm:gap-3 sm:text-center md:p-5">
              <Image src={`/images/partners/${c.badge}.png`} alt="" width={135} height={126} className="row-span-4 h-auto w-16 sm:h-24 sm:w-auto" />
              <span className="font-display text-base font-semibold leading-snug text-ink">{c.name}</span>
              <span className="flex-1 text-sm leading-relaxed text-ink/70">{c.text}</span>
              <span className="w-fit rounded-full border border-ink/15 px-3 py-1 text-xs font-medium text-ink/70">Por confirmar</span>
              <span className="text-sm font-semibold text-indigo">Contáctanos</span>
            </InquiryLink>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-col items-start gap-4 rounded-xl border border-ink/10 bg-paper p-5 sm:flex-row sm:items-center sm:gap-6">
        <Image src="/images/partners/cp-ritmo.png" alt="" width={120} height={119} className="h-20 w-auto flex-shrink-0" />
        <div className="flex-1">
          <p className="font-display text-lg font-semibold leading-snug text-ink">Certifícate a tu Ritmo</p>
          <p className="mt-1 text-sm text-ink/70">Modalidad off-line, a tu ritmo. Aplica para todas las certificaciones.</p>
        </div>
        <InquiryLink prefill={{ audience: "profesional", interest: AT_YOUR_PACE }} className="btn-primary flex-shrink-0">Contáctanos</InquiryLink>
      </div>
    </Reveal>
    </div>
  );
}
