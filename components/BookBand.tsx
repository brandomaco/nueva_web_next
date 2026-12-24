"use client";

import Image from "next/image";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { track } from "@/lib/track";
import s from "./Book.module.css";

// Lo que el equipo le pide al líder y lo que el libro propone responder, literal.
// En el libro, Luis y Sofía dicen su frase; a las demás, que van sin autor, se les puso el nombre de otro personaje.
// La de Mónica une “Tenemos un problema con…” (p. 74) y “¿Qué hago?” (p. 76); “un cliente” es agregado. x, y: lugar sobre el libro (%); r: giro
const NOTES = [
  { from: "Sofía", text: "Ok, ¿cómo lo quieres?", reply: "Puedes decidir el formato.", page: 77, x: 50, y: 0, r: 5 },
  { from: "Valeria", text: "¿Entonces ya no nos vas a ayudar?", reply: "Sí, pero distinto: voy a quitar obstáculos y ayudarles a decidir.", page: 31, x: 0, y: 6, r: -6 },
  { from: "Kevin", text: "¿Y si me equivoco?", reply: "Si algo sale mal, lo arreglamos y aprendemos.", page: 77, x: 56, y: 76, r: -4 },
  { from: "Mónica", text: "Tenemos un problema con un cliente. ¿Qué hago?", reply: "¿Qué has intentado y qué harías tú?", page: 74, x: 1, y: 68, r: 5 },
  { from: "Julián", text: "Tú sabes más, mejor hazlo tú.", reply: "Te ayudo a pensarlo, pero el siguiente paso es tuyo.", page: 76, x: 44, y: 50, r: 3 },
  { from: "Ana", text: "Mejor dime tú qué hago.", reply: "Te ayudo, pero primero dime qué harías tú.", page: 25, x: 2, y: 38, r: -3 },
  { from: "Luis", text: "El expediente de la empresa Torres tiene una duda. ¿Lo revisas?", reply: "¿Qué recomiendas tú y por qué?", page: 26, x: 25, y: 20, r: -2 },
];

// El punto final va después de las comillas; ? y ! quedan dentro
const quote = (s: string) => (s.endsWith(".") ? `“${s.slice(0, -1)}”.` : `“${s}”`);

type Way = { x: number; y: number };

/** Los mensajes del equipo entierran el libro; el visitante los lanza y lo despeja. */
export default function BookBand() {
  const [gone, setGone] = useState<Record<number, Way>>({});
  const [last, setLast] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const [touch, setTouch] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);

  // Con el dedo solo se lanzan a los lados, para no trabar el scroll
  useEffect(() => setTouch(window.matchMedia("(pointer: coarse)").matches), []);

  const left = NOTES.length - Object.keys(gone).length;
  const clear = (i: number, way: Way) => {
    if (gone[i]) return;
    if (round === 0 && left === NOTES.length) track("libro_mensajes", "inicio");
    if (round === 0 && left === 1) track("libro_mensajes", "fin");
    setGone((g) => ({ ...g, [i]: way }));
    setLast(i);
  };

  const onClick = (e: MouseEvent<HTMLButtonElement>, i: number) => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    clear(i, { x: NOTES[i].x < 30 ? -700 : 700, y: -80 });
    // Con teclado, el foco pasa al siguiente mensaje y, al final, al botón
    if (e.detail === 0) {
      const next = [...(stage.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? [])].filter((b) => b !== e.currentTarget).pop();
      (next ?? stage.current?.parentElement?.querySelector<HTMLAnchorElement>("a"))?.focus({ preventScroll: true });
    }
  };

  const again = () => {
    setGone({});
    setLast(null);
    setRound(round + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={`${s.band} relative z-10 overflow-x-clip pt-20 text-white`}>
        <div className="container-lab grid gap-x-8 gap-y-4 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:grid-rows-[1fr_auto_auto_1fr] md:gap-y-6 md:py-9 lg:gap-x-14">
          <div className="md:row-start-2">
            <p className="flex items-center gap-x-3">
              <span className="rounded-full bg-mint px-3 py-1 text-sm font-bold leading-tight text-ink lg:text-base">Nuevo libro</span>
              <span className="text-base text-white lg:text-lg">
                de <a href="/ascendido-sin-manual#autor" aria-label="Brando Maco, conoce al autor" className="relative inline-block font-semibold underline decoration-mint decoration-2 underline-offset-4 transition-colors duration-150 after:absolute after:-inset-x-2 after:-inset-y-3 hover:text-mint">Brando Maco</a>
              </span>
            </p>
            <p className="mt-3 text-balance font-display text-[2.2rem] font-bold leading-[1.05] tracking-tightest md:text-[2.7rem] lg:text-[3.4rem] xl:text-[4rem]">¿Todo depende de ti?</p>
            <p className="mt-3 font-display text-[1.45rem] font-bold leading-tight tracking-tight text-mint md:mt-4 lg:text-[1.75rem] xl:text-[2.1rem]">Ascendido sin manual</p>
            <p className="mt-1 max-w-[30rem] text-base leading-snug text-white/90 lg:text-lg">El libro para líderes que nunca recibieron un manual.</p>
          </div>

          <div ref={stage} className={`${s.pile} md:col-start-2 md:row-span-4 md:row-start-1 md:self-center`}>
            <div aria-hidden="true" className={`${s.mini} ${left === 0 ? s.miniFree : ""}`}>
              <div className={s.book}>
                <div className={s.back} />
                <div className={s.edgeR} />
                <div className={s.edgeB} />
                <div className={`${s.face} ${s.coverFront}`}>
                  <Image src="/ascendido-sin-manual/assets/portada.webp" alt="" width={1440} height={1080} sizes="(min-width: 1024px) 480px, 340px" preload />
                </div>
              </div>
            </div>

            {NOTES.map((n, i) => {
              const out = gone[i];
              return (
                <motion.button
                  key={`${round}-${i}`}
                  type="button"
                  disabled={!!out}
                  onClick={(e) => onClick(e, i)}
                  drag={touch ? "x" : true}
                  dragMomentum={false}
                  onPointerDown={() => (dragged.current = false)}
                  onDragStart={() => (dragged.current = true)}
                  onDragEnd={(_, d) => {
                    const far = Math.hypot(d.offset.x, d.offset.y) || 1;
                    clear(i, { x: (d.offset.x / far) * 900, y: touch ? 0 : (d.offset.y / far) * 600 });
                  }}
                  whileDrag={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: -420, x: 0, rotate: n.r * 4 }}
                  animate={out ? { opacity: 0, x: out.x, y: out.y, rotate: n.r * 5 } : { opacity: 1, y: 0, x: 0, rotate: n.r }}
                  transition={out ? { duration: 0.45, ease: [0.23, 1, 0.32, 1] } : { type: "spring", duration: 0.7, bounce: 0.28, delay: 0.9 + i * 0.2, opacity: { duration: 0.15, delay: 0.9 + i * 0.2 } }}
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  className={`${s.note} ${out ? "pointer-events-none" : ""}`}
                >
                  <span className="block text-[0.72rem] font-semibold text-indigo lg:text-xs">{n.from} - tu equipo</span>
                  {n.text}
                </motion.button>
              );
            })}
          </div>

          <div className="relative z-10 md:row-start-3">
            <div aria-live="polite" className="flex min-h-[4.6rem] items-center text-[0.95rem] leading-snug lg:text-base">
              {last === null ? (
                <p className="text-base font-semibold lg:text-lg">Quítate un mensaje de encima y mira qué responder: lánzalo o tócalo.</p>
              ) : (
                <p key={last} className={s.said}>
                  {left > 0 ? (
                    <>
                      <span className="block">
                        Respóndele: <strong className="font-semibold italic text-mint">{quote(NOTES[last].reply)}</strong>
                      </span>
                      <span className="mt-1 block text-sm text-white/85">
                        Página {NOTES[last].page} del libro. Te {left === 1 ? "queda 1 mensaje" : `quedan ${left} mensajes`}.
                      </span>
                    </>
                  ) : (
                    <>
                      <strong className="font-semibold text-mint">Despejado.</strong> Ahora tu equipo también decide.{" "}
                      <button type="button" onClick={again} className="font-semibold underline decoration-white/50 underline-offset-4 hover:text-mint">
                        Repetir
                      </button>
                    </>
                  )}
                </p>
              )}
            </div>
            <a
              href="/ascendido-sin-manual"
              className="mt-3 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[#FFDD55] px-8 text-base font-bold text-ink transition-[background-color,transform] duration-150 ease-out-strong hover:bg-white active:scale-[0.97] md:mt-4 md:inline-flex md:w-auto"
            >
              Conocer el libro <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
