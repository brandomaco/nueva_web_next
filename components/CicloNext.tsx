import XMark from "./XMark";
import InquiryLink from "./InquiryLink";
import { Reveal } from "./Reveal";
import CicloSteps from "./CicloSteps";

export default function CicloNext() {
  return (
    <section id="ciclo-next" className="scroll-mt-20 bg-ink py-16 text-white md:py-20">
      <div className="container-lab">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-mint">Nuestro método · Ciclo NEXT</p>
          <h2 className="mt-5 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight md:text-4xl">El cambio se practica en ciclos.</h2>
        </Reveal>

        <CicloSteps />

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="flex items-center gap-4 text-base text-white/75">
            <XMark className="h-7 w-7 flex-shrink-0 text-mint" />
            Al cerrar la T empieza una nueva N: siempre hay un next.
          </p>
          <InquiryLink prefill={{ audience: "empresa", message: "Quiero conocer cómo aplicar el Ciclo NEXT en mi organización." }} className="btn-light">
            Aplicarlo en mi organización
          </InquiryLink>
        </Reveal>
      </div>
    </section>
  );
}
