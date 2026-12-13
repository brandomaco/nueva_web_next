"use client";

import Image from "next/image";
import { useState } from "react";

export type Logo = [file: string, name: string, size: [w: number, h: number], art: [x: number, y: number, w: number, h: number]];

/** Tamaño en pantalla: misma "superficie" para todos, sin pasarse de ancho ni de alto. */
function fit(w: number, h: number) {
  const ratio = w / h;
  const height = Math.min(Math.sqrt(6200 / ratio), 70, 205 / ratio);
  return { width: Math.round(height * ratio), height: Math.round(height) };
}

function Group({ logos, copy = false }: { logos: Logo[]; copy?: boolean }) {
  return (
    <ul className={`marquee-group flex [--k:0.8] sm:[--k:1] ${copy ? "marquee-copy" : ""}`} aria-hidden={copy || undefined}>
      {logos.map(([file, name, [fileW, fileH], [x, y, w, h]]) => {
        const box = fit(w, h);
        return (
          <li key={file} className="group flex h-16 flex-shrink-0 items-center justify-center px-5 sm:h-20 sm:px-8">
            <span className="relative block overflow-hidden" style={{ width: `calc(var(--k) * ${box.width}px)`, height: `calc(var(--k) * ${box.height}px)` }}>
              <Image
                src={`/images/clients/${file}.png`}
                alt={copy ? "" : name}
                width={fileW}
                height={fileH}
                loading="eager"
                className="absolute h-auto max-w-none grayscale transition-[filter] duration-200 ease-out group-hover:grayscale-0"
                style={{ width: `${(fileW / w) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }}
              />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Dos filas que se deslizan en sentidos opuestos. Se detienen al pasar el mouse o con el botón. */
export default function LogoMarquee({ rows }: { rows: Logo[][] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={paused ? "marquee-paused" : undefined}>
      <div className="flex flex-col gap-2">
        {rows.map((logos, i) => (
          <div key={logos[0][0]} className="marquee">
            <div className={`marquee-track ${i % 2 ? "marquee-reverse" : ""}`}>
              <Group logos={logos} />
              <Group logos={logos} copy />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-end motion-reduce:hidden">
        <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-[44px] text-xs font-medium text-ink/60 transition-colors duration-150 hover:text-ink">
          {paused ? "▶ Reanudar logos" : "❚❚ Pausar logos"}
        </button>
      </div>
    </div>
  );
}
