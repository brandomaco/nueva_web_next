import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import Visual from "./Visual";
import type { Photo } from "@/lib/photos";

/** Portada común de las páginas internas: siempre oscura. */
export default function PageHero({ eyebrow, title, text, photo, badge, back, children }: { eyebrow: string; title: ReactNode; text: string; photo?: Photo; badge?: { src: string; alt: string }; back?: { href: string; label: string }; children?: ReactNode }) {
  return (
    <section className="bg-indigo-950 pb-10 pt-24 md:pb-16 md:pt-32">
      <div className="container-lab grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`self-center ${photo?.wide ? "lg:col-span-6" : "lg:col-span-7"}`}>
          {back && (
            <Link href={back.href} className="mb-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white/80 transition-colors duration-150 hover:text-mint">
              <span aria-hidden="true">←</span> {back.label}
            </Link>
          )}
          <p className="enter text-xs font-bold uppercase tracking-[0.22em] text-mint">{eyebrow}</p>
          <h1 className="enter mt-4 text-balance font-display text-[2rem] md:mt-5 font-semibold leading-[1.12] tracking-tightest text-white [animation-delay:60ms] md:text-[3.1rem]">
            {title}
          </h1>
          <p className="enter mt-4 max-w-2xl text-base leading-relaxed md:mt-6 md:text-lg text-white/80 [animation-delay:120ms]">{text}</p>
          {children && <div className="enter mt-6 flex flex-col gap-3 md:mt-8 [animation-delay:180ms] sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
        {badge ? (
          <div className="flex items-center justify-center rounded-2xl bg-white p-5 lg:col-span-5 lg:min-h-[320px] lg:p-8">
            <Image src={badge.src} alt={badge.alt} width={300} height={300} priority className="h-32 w-auto lg:h-60" />
          </div>
        ) : (
          <Visual photo={photo} className={photo?.wide ? "aspect-video self-center lg:col-span-6" : `lg:col-span-5 ${photo ? "min-h-[320px]" : "hidden min-h-[320px] lg:flex"}`} />
        )}
      </div>
    </section>
  );
}
