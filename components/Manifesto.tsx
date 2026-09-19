import { Reveal } from "./Reveal";

export default function Manifesto() {
  return (
    <section id="nosotros" className="bg-sand py-28 md:py-36">
      <div className="container-lab">
        <Reveal>
          <span className="section-label">Lo que nos mueve</span>
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-12">
          <Reveal delay={0.1} className="lg:col-span-8">
            <p className="text-balance font-display text-[1.9rem] font-light leading-[1.3] text-ink md:text-[2.6rem]">
              Creemos que el cambio no solo es posible, sino{" "}
              <span className="italic text-indigo">necesario</span> para alcanzar
              el éxito de forma sostenible en entornos cambiantes. Diseñamos
              experiencias transformadoras de aprendizaje y consultorías potentes
              que empoderan a personas, equipos y organizaciones a{" "}
              <span className="italic">desarrollarse, conectar y liderar</span>{" "}
              con propósito.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="flex flex-col gap-6 lg:col-span-4 lg:border-l lg:border-ink/10 lg:pl-10">
            <p className="text-base leading-relaxed text-ink/65">
              No ofrecemos capacitaciones estándar: creamos experiencias vivenciales
              y personalizadas, centradas en desbloquear el potencial de tu equipo
              a través del conocimiento, la experiencia y la aplicación práctica.
            </p>
            <p className="text-base leading-relaxed text-ink/65">
              En cada interacción buscamos resultados extraordinarios que permitan
              a tu organización subir al siguiente nivel.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
