"use client";

import Image from "next/image";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { motion, useInView, useSpring } from "framer-motion";
import { RevealItem, RevealStagger } from "./Reveal";
import s from "./Book.module.css";

const BOOK = "/ascendido-sin-manual";

// Textos literales del libro: lo que le pasa al líder y la conversación de "Así suena", dicha mal y dicha bien
const CHAPTERS = [
  { name: "Tu nuevo rol", pain: "Sigo haciendo gran parte del trabajo técnico por mi cuenta.", bad: "Pásamelo, yo lo veo.", good: "¿Qué recomiendas tú y por qué?", page: 26 },
  { name: "Expectativas", pain: "Nunca hablé con mi equipo de lo que esperamos unos de otros.", bad: "Necesito más compromiso del equipo.", good: "¿Es realista? ¿Qué necesitarían para lograrlo?", page: 55 },
  { name: "Delegar", pain: "Me cuesta soltar tareas porque “más rápido lo hago yo”.", bad: "Como te parezca, tú sabes.", good: "Propón tú el formato y lo decidimos juntas el lunes.", page: 72 },
  { name: "Feedback", pain: "Dejo el feedback incómodo para después, hasta que el problema explota.", bad: "Otra vez tarde, Kevin. Así no se puede.", good: "Los últimos cuatro sábados llegaste tarde. El equipo cubre tu zona y se está molestando.", page: 91 },
  { name: "Reconocer", pain: "Hablo con mi equipo sobre todo cuando algo sale mal.", bad: "No quiero ver otra semana así.", good: "Equipo, ayer Carolina cerró un reclamo de tres semanas y el cliente se quedó con nosotros.", page: 110 },
  { name: "Excompañero", pain: "Lidero a personas que hasta hace poco eran mis compañeros.", bad: "Oye, ¿todo bien? Te noto raro.", good: "Ricardo, sé que los dos queríamos el puesto. ¿Tomamos un café mañana para conversarlo?", page: 129 },
  { name: "Tu propio líder", pain: "No tengo claro qué espera de mí mi propio líder.", bad: "El equipo ha trabajado muchísimo.", good: "¿Tenemos 45 minutos el lunes para alinear lo que esperas del equipo?", page: 148 },
  { name: "Contigo", pain: "Termino la semana sin energía y sin tiempo para pensar.", bad: "Todo bien, todo bajo control.", good: "La verdad, cansada. Reviso de noche todas las piezas.", page: 167 },
];

// El punto final va después de las comillas; ? y ! quedan dentro
const quote = (s: string) => (s.endsWith(".") ? `“${s.slice(0, -1)}”.` : `“${s}”`);

function Bad({ i }: { i: number }) {
  return (
    <div className="flex h-full flex-col p-7 text-white">
      <p className="text-sm font-semibold text-white/75">Lo que sueles decir</p>
      <p className="my-auto text-balance font-display text-2xl font-semibold italic leading-snug">{quote(CHAPTERS[i].bad)}</p>
      <p className="text-sm text-white/75">Capítulo {i + 1}. {CHAPTERS[i].name}</p>
    </div>
  );
}

function Good({ i }: { i: number }) {
  const c = CHAPTERS[i];
  return (
    <>
      {/* Con espacio: solo la página derecha */}
      <div className="hidden h-full flex-col py-7 pl-9 pr-6 text-ink xl:flex">
        <p className="text-sm font-semibold">Prueba decirlo así</p>
        <p className={`my-auto text-balance font-display font-semibold italic leading-snug ${c.good.length > 70 ? "text-[1.3rem]" : "text-2xl"}`}>{quote(c.good)}</p>
        <p className="text-sm">Está en la página {c.page}</p>
      </div>
      {/* En pantallas chicas: las dos respuestas en una sola página */}
      <div className="flex h-full flex-col text-ink xl:hidden">
        <div className="bg-ink py-3 pl-7 pr-4 text-white">
          <p className="text-xs font-semibold text-white/75">Lo que sueles decir</p>
          <p className="mt-1 font-display text-[0.95rem] font-semibold italic leading-snug">{quote(c.bad)}</p>
        </div>
        <div className="flex flex-1 flex-col justify-between py-3 pl-7 pr-4">
          <p className="text-xs font-semibold">Prueba decirlo así</p>
          <p className="font-display text-[0.95rem] font-semibold italic leading-snug">{quote(c.good)}</p>
          <p className="text-xs">Capítulo {i + 1}, página {c.page}</p>
        </div>
      </div>
    </>
  );
}

/** El libro responde: tocas lo que te pasa y se abre en la misma conversación, dicha mal y dicha bien. */
export default function Book() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(section, { once: true, amount: 0.15 });
  const stageSeen = useInView(stage, { once: true, amount: 0.6 });
  const [{ now, before, turn }, setPick] = useState<{ now: number | null; before: number | null; turn: number }>({ now: null, before: null, turn: 0 });
  const rotateX = useSpring(0, { stiffness: 90, damping: 14 });
  const rotateY = useSpring(0, { stiffness: 90, damping: 14 });

  const pick = (i: number) => setPick((p) => (p.now === i ? p : { now: i, before: p.now, turn: p.turn + 1 }));

  // Se abre solo una vez, para mostrar que responde
  useEffect(() => {
    if (!stageSeen) return;
    const id = setTimeout(() => setPick((p) => (p.now === null ? { now: 2, before: null, turn: 1 } : p)), 1700);
    return () => clearTimeout(id);
  }, [stageSeen]);

  // En celular las frases van en fila: la elegida se desliza al centro
  useEffect(() => {
    const b = section.current?.querySelector<HTMLElement>("[aria-pressed=true]");
    const row = b?.parentElement?.parentElement;
    if (!b || !row || row.scrollWidth <= row.clientWidth) return;
    const r = b.getBoundingClientRect();
    const box = row.getBoundingClientRect();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: r.left - box.left - (box.width - r.width) / 2, behavior: calm ? "auto" : "smooth" });
  }, [now]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    rotateX.set((0.5 - (e.clientY - r.top) / r.height) * 10);
  };
  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section ref={section} id="libro" aria-labelledby="libro-titulo" className={`${s.section} ${seen ? s.on : ""} scroll-mt-20 overflow-hidden py-14 text-white md:py-24`}>
      <div className="container-lab">
        <div className="relative">
        <h2 id="libro-titulo" className="font-display text-[clamp(2.45rem,8.6vw,7.5rem)] font-bold leading-[1.02] tracking-tightest">
          Te ascendieron.
          <br />
          ¿Y el{" "}
          <span className="relative inline-block">
            manual
            <span aria-hidden="true" className={s.strike} />
          </span>
          ?
        </h2>
        <Image src={`${BOOK}/assets/sello.webp`} alt="Ahora con manual" width={660} height={660} sizes="240px" className={`${s.seal} absolute right-0 top-1/2 hidden md:block md:w-32 lg:w-44 xl:w-60`} />
        </div>

        <div className="mt-8 grid gap-6 md:mt-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-10 xl:grid-cols-[1fr_auto]">
          <div className="min-w-0">
            <p className="text-lg font-medium text-white md:text-xl">Toca lo que te está pasando. El libro te responde.</p>
            <RevealStagger className="-mx-6 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-3 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0">
              {CHAPTERS.map((c, i) => (
                <RevealItem key={c.name} className="w-[15.5rem] flex-shrink-0 snap-center md:w-auto">
                  <button
                    type="button"
                    aria-pressed={now === i}
                    onClick={() => pick(i)}
                    className="h-full w-full rounded-2xl rounded-bl-[4px] bg-white/10 px-4 py-3.5 text-left text-[0.95rem] leading-snug text-white transition-[background-color,color,transform] duration-150 ease-out-strong hover:bg-white/20 active:scale-[0.97] aria-pressed:bg-mint aria-pressed:font-medium aria-pressed:text-ink"
                  >
                    {c.pain}
                  </button>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>

          <div className="min-w-0 xl:w-[min(51vw,744px)]" onPointerMove={onMove} onPointerLeave={onLeave}>
            <div ref={stage} className={`${s.stage} ${now !== null ? s.open : ""}`}>
              <motion.div className={s.tilt} style={{ rotateX, rotateY }}>
                <div className={s.book}>
                  <div className={s.back} />
                  <div className={s.edgeR} />
                  <div className={s.edgeB} />
                  <div className={s.page} aria-live="polite">{now !== null && <Good i={now} />}</div>
                  {now !== null && before !== null && (
                    <div key={turn} className={s.leaf} aria-hidden="true">
                      <div className={`${s.face} ${s.page}`}><Good i={before} /></div>
                      <div className={`${s.face} ${s.inner}`}><Bad i={now} /></div>
                    </div>
                  )}
                  <div className={s.cover} aria-hidden="true">
                    <div className={`${s.face} ${s.coverFront}`}>
                      <Image src={`${BOOK}/assets/portada.webp`} alt="" width={1440} height={1080} sizes="400px" />
                    </div>
                    <div className={`${s.face} ${s.inner}`}>{now !== null && <Bad i={before ?? now} />}</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-6 border-t border-white/15 pt-8 md:mt-12 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            <strong className="font-semibold text-white">Ascendido sin manual.</strong> Las 8 conversaciones que nadie te enseñó. El nuevo libro de Brando Maco.
          </p>
          {/* La página del libro es HTML propio: se abre con <a>, no con <Link> */}
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-shrink-0">
            <a href={`${BOOK}#capitulo-gratis`} className="btn-light justify-center !bg-mint hover:!bg-white">Leer el capítulo 1 gratis</a>
            <a href={BOOK} className="btn-outline-light justify-center">Conocer el libro</a>
          </div>
        </div>
      </div>
    </section>
  );
}
