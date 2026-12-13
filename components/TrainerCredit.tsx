import Image from "next/image";
import { TRAINER } from "@/lib/content";

/** Quién dicta: va en la ficha de cada certificación. */
export default function TrainerCredit({ label }: { label: string }) {
  return (
    <div className="mt-6 flex items-center gap-4 border-t border-ink/10 pt-5">
      <Image src={TRAINER.photo} alt="" width={1402} height={1122} className="h-14 w-14 flex-shrink-0 rounded-full object-cover" />
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/55">{label}</p>
        <p className="mt-0.5 font-display text-base font-semibold text-ink">{TRAINER.name}</p>
        <p className="text-sm text-ink/70">{TRAINER.role}</p>
        <a href={TRAINER.url} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-sm font-semibold text-indigo underline underline-offset-4">
          brandomaco.com<span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      </div>
    </div>
  );
}
