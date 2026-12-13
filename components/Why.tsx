import { Reveal, RevealItem, RevealStagger } from "./Reveal";
import XMark from "./XMark";

const PRACTICES = [
  { title: "Trabajas sobre tus propios casos", text: "No ofrecemos capacitaciones estándar: partimos de los retos de tu equipo." },
  { title: "Ensayas la conversación difícil antes de tenerla", text: "En un entorno seguro, donde equivocarse es parte del método." },
  { title: "Pruebas en pequeño y mides", text: "Experimentos cortos, con un punto de partida para saber qué mejoró." },
  { title: "La IA es tu copiloto", text: "Los entrenamientos incorporan la aplicación práctica de Inteligencia Artificial." },
];

export default function Why() {
  return (
    <section className="bg-indigo py-16 text-white md:py-20">
      <div className="container-lab">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/80">Qué significa practicar</p>
          <h2 className="mt-5 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight md:text-4xl">Así se trabaja en el laboratorio.</h2>
        </Reveal>
        <RevealStagger className="mt-7 grid gap-x-8 gap-y-5 md:mt-10 md:gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {PRACTICES.map((p) => (
            <RevealItem key={p.title} className="grid grid-cols-[1.25rem_1fr] content-start gap-x-3 border-t border-white/30 pt-5 md:block md:pt-6">
              <XMark right="#00FFD9" className="mt-0.5 h-5 w-5" />
              <h3 className="text-balance font-display md:mt-4 text-lg font-semibold leading-snug">{p.title}</h3>
              <p className="col-start-2 mt-2 text-sm leading-relaxed text-white/85 md:mt-3">{p.text}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
