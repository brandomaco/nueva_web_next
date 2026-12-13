import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { KAIZEN_CIP } from "@/lib/content";

/** La certificación propia va primero en Cursos. */
export default function KaizenFeature() {
  return (
    <section className="bg-indigo py-10 text-white md:py-16">
      <Reveal className="container-lab flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
        <span className="flex h-40 w-40 flex-shrink-0 items-center justify-center rounded-full bg-white p-1.5 md:h-60 md:w-60">
          <Image src={KAIZEN_CIP.badge} alt={`Insignia ${KAIZEN_CIP.name}`} width={800} height={800} className="h-full w-auto" />
        </span>
        <div className="flex-1">
          <h2 className="text-balance font-display text-2xl font-semibold leading-tight md:text-3xl">{KAIZEN_CIP.name}</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90">
            Nuestra certificación internacional: la creamos en Next Idea Lab y está avalada por Certiprof. Certifícate a tu ritmo.
          </p>
        </div>
        <Link href="/certificacionkaizen" className="btn-light flex-shrink-0">Ver certificación</Link>
      </Reveal>
    </section>
  );
}
