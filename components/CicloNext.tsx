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
      </div>
    </section>
  );
}
