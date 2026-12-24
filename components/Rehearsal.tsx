"use client";

import { useCallback, useRef, useState } from "react";
import InquiryLink from "./InquiryLink";
import { Reveal } from "./Reveal";
import XProgress from "./XProgress";
import { track } from "@/lib/track";

// Caso de Mariana y Kevin, capítulo 4 de “Ascendido sin manual” (p. 87, 88, 91 y 97), resumido.
// Agregados para el ensayo: “Claro, ahí conversamos.”, la opción de callar, el sándwich de elogios y sus reacciones.
type Option = { say: string; action?: boolean; back: string; note: string; good?: boolean };
const ROUNDS: { scene: string; ask: string; options: Option[] }[] = [
  {
    scene: "Es sábado. Kevin, de tu equipo, acaba de llegar tarde por cuarta vez seguida. La tienda está llena.",
    ask: "¿Qué haces?",
    options: [
      { say: "Otra vez tarde, Kevin. Así no se puede.", back: "¿Me lo dices delante de todos?", note: "En público, Kevin se defiende para cuidar su imagen y deja de escuchar." },
      { say: "Kevin, ¿tomamos un café el martes a las diez? Quiero conversar contigo sobre los sábados.", back: "Claro, ahí conversamos.", note: "Elegiste hablar a solas y le avisaste del tema. No llegará a ciegas.", good: true },
      { say: "No le dices nada. Quizá mejore solo.", action: true, back: "Al sábado siguiente, Kevin vuelve a llegar tarde.", note: "Callar algo que tu equipo necesita saber también es una decisión." },
    ],
  },
  {
    scene: "Es martes, diez de la mañana. Están a solas, con un café.",
    ask: "¿Cómo se lo dices?",
    options: [
      { say: "Los últimos cuatro sábados llegaste tarde. El equipo cubre tu zona y se está molestando.", back: "Tienes razón, no me di cuenta de que les afectaba.", note: "Dijiste un hecho y su impacto, sin juzgar a Kevin.", good: true },
      { say: "Eres muy bueno en lo tuyo. A veces llegas tarde, pero haces un gran trabajo.", back: "¡Gracias!", note: "Entre dos elogios, el mensaje se diluye. Kevin no sabe qué debe cambiar." },
      { say: "Siempre es lo mismo contigo.", back: "Ok…", note: "“Siempre” invita a discutir o a callarse, no a cambiar." },
    ],
  },
  {
    scene: "Kevin te está escuchando.",
    ask: "¿Cómo cierras la conversación?",
    options: [
      { say: "Bueno, ya lo sabes. Avísame cualquier cosa.", back: "Ok, gracias.", note: "No hubo un pedido claro, así que nada quedó acordado." },
      { say: "Que no se repita.", back: "Ok…", note: "Kevin entendió la orden, pero tú no te enteraste de qué está pasando." },
      { say: "Necesito que estés a la apertura. ¿Qué está pasando los sábados?", back: "Llevo a mi hija donde su abuela. ¿Podemos ver mi horario?", note: "Hiciste un pedido claro y preguntaste. Descubriste algo que no sabías.", good: true },
    ],
  },
];

const focusQuietly = (node: HTMLElement | null) => node?.focus({ preventScroll: true });

/** Ensayo de una conversación difícil: Kevin reacciona a lo que eliges y siempre puedes volver a intentarlo. */
export default function Rehearsal() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  const touched = useRef(false);

  const done = round === ROUNDS.length;
  const { scene, ask, options } = ROUNDS[Math.min(round, ROUNDS.length - 1)];
  const choice = picked === null ? null : options[picked];
  // Las flechas (tú y Kevin) se acercan cuando la conversación avanza y se alejan cuando se cierra
  const closeness = done ? 1 : (round + 1 + (choice ? (choice.good ? 1 : -0.8) : 0)) / (ROUNDS.length + 1);

  // Al cambiar de escena el foco pasa a su inicio, solo si la persona ya interactuó
  const sceneRef = useCallback((node: HTMLElement | null) => {
    if (touched.current) focusQuietly(node);
  }, []);

  function pick(i: number) {
    if (!touched.current) track("ensayo_conversacion", "inicio");
    touched.current = true;
    setPicked(i);
    setTries(tries + 1);
  }
  function next() {
    if (choice?.good) {
      if (round === ROUNDS.length - 1) track("ensayo_conversacion", "fin");
      setRound(round + 1);
    }
    setPicked(null);
  }
  function restart() {
    setRound(0);
    setPicked(null);
    setTries(0);
  }

  const bubble = "max-w-[88%] rounded-2xl px-4 py-3 text-base leading-snug";

  return (
    <section id="ensayo" aria-labelledby="ensayo-titulo" className="scroll-mt-20 bg-paper py-12 md:py-20">
      <div className="container-lab grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <Reveal className="lg:col-span-5">
          <span className="section-label">Practica ahora</span>
          <h2 id="ensayo-titulo" className="mt-5 text-balance font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">Ensaya una conversación difícil.</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70">Elige qué decir y mira cómo reacciona la otra persona. Si no sale bien, vuelves a intentarlo: para eso es un ensayo.</p>
          <div aria-hidden="true" className="mt-6 flex items-center gap-4 text-sm font-semibold md:mt-10">
            <span className="text-ink">Tú</span>
            <XProgress value={closeness} right="#5E17EB" className="h-14 w-auto text-ink md:h-24" />
            <span className="text-indigo">Kevin</span>
          </div>
        </Reveal>

        <div className="rounded-2xl border border-ink/10 bg-white p-5 md:p-8 lg:col-span-7">
          <div className="flex min-h-[29rem] flex-col sm:min-h-[27rem]">
            {done ? (
              <div className="enter my-auto">
                <h3 ref={sceneRef} tabIndex={-1} className="font-display text-2xl font-semibold leading-snug text-ink focus:outline-none md:text-3xl">
                  {tries === ROUNDS.length ? "Lo resolviste a la primera." : `Lo resolviste con ${tries - ROUNDS.length} ${tries - ROUNDS.length === 1 ? "reintento" : "reintentos"}.`}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink/75">Dijiste el hecho, el impacto y tu pedido. Después preguntaste. Ahora tú y Kevin pueden acordar un horario que funcione.</p>
                <p className="mt-4 text-lg font-medium leading-snug text-ink">¿Qué conversación estás postergando tú?</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <span onClick={() => track("ensayo_conversacion", "contacto")} className="contents">
                    <InquiryLink prefill={{ audience: "profesional", interest: "Mentorías Individuales", message: "Hice el ensayo de conversación en la web y quiero practicar una conversación mía." }} className="btn-primary justify-center">
                      Practicar mi conversación
                    </InquiryLink>
                  </span>
                  <button type="button" onClick={restart} className="btn-ghost justify-center">Repetir el ensayo</button>
                </div>
                <p className="mt-6 text-sm text-ink/70">
                  Caso adaptado del libro{" "}
                  {/* La página del libro es HTML propio: se abre con <a>, no con <Link> */}
                  <a href="/ascendido-sin-manual" className="font-semibold text-indigo underline underline-offset-4">Ascendido sin manual</a>, de Brando Maco.
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm font-semibold text-indigo">Escena {round + 1} de {ROUNDS.length}</p>
                <p key={round} ref={sceneRef} tabIndex={-1} className="mt-2 text-lg leading-snug text-ink focus:outline-none md:text-xl">{scene}</p>

                {choice ? (
                  <div key="reply" className="mt-6 flex flex-1 flex-col">
                    {choice.action ? (
                      <p className="text-base italic text-ink/70">{choice.say}</p>
                    ) : (
                      <p className={`${bubble} enter self-end rounded-br-[4px] bg-ink text-white`}><span className="sr-only">Tú: </span>{choice.say}</p>
                    )}
                    <div aria-live="polite">
                      {choice.action ? (
                        <p className="enter mt-3 text-base italic text-ink/70 [animation-delay:350ms]">{choice.back}</p>
                      ) : (
                        <p className={`${bubble} enter mt-3 w-fit rounded-bl-[4px] [animation-delay:350ms] ${choice.good ? "bg-mint text-ink" : "bg-ink/10 text-ink"}`}>
                          <span className="block text-xs font-semibold text-ink/70">Kevin</span>
                          {choice.back}
                        </p>
                      )}
                      <p className="enter mt-6 border-t border-ink/10 pt-4 text-base leading-snug text-ink/80 [animation-delay:700ms]">{choice.note}</p>
                    </div>
                    <button ref={focusQuietly} type="button" onClick={next} className={`${choice.good ? "btn-primary" : "btn-ghost"} mt-auto justify-center self-start`}>
                      {choice.good ? (round === ROUNDS.length - 1 ? "Ver cómo terminó" : "Continuar") : "Probar de otra forma"}
                    </button>
                  </div>
                ) : (
                  <div key="options" className="mt-6">
                    <h3 className="font-display text-base font-semibold text-ink">{ask}</h3>
                    <div className="mt-3 flex flex-col gap-3">
                      {options.map((o, i) => (
                        <button
                          key={o.say}
                          type="button"
                          onClick={() => pick(i)}
                          className="min-h-[56px] rounded-xl border border-ink/15 bg-white px-4 py-3 text-left text-base leading-snug text-ink transition-[border-color,transform] duration-150 ease-out-strong hover:border-indigo active:scale-[0.98]"
                        >
                          {o.action ? o.say : `“${o.say.replace(/\.$/, "")}”${o.say.endsWith(".") ? "." : ""}`}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
