import Image from "next/image";
import type { CSSProperties } from "react";
import XMark from "./XMark";
import type { Photo } from "@/lib/photos";

/** Panel visual de las portadas: foto si existe; si no, la X de la marca. */
export default function Visual({ photo, className = "" }: { photo?: Photo; className?: string }) {
  return (
    <div className={`enter relative flex flex-col overflow-hidden rounded-2xl bg-indigo [animation-delay:120ms] ${className}`}>
      {photo ? (
        <div className={`relative flex-1 ${photo.wide ? "" : "min-h-[240px]"}`}>
          <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover [object-position:var(--pos-mobile)] md:[object-position:var(--pos)]" style={{ "--pos": photo.position ?? "center", "--pos-mobile": photo.mobilePosition ?? photo.position ?? "center" } as CSSProperties} />
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center p-8">
          <XMark animate right="#00FFD9" className="w-1/2 max-w-[240px] text-white" />
        </div>
      )}
    </div>
  );
}
