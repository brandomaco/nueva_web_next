"use client";

import { ReactNode, useId, useState } from "react";

/** En celular el contenido se abre a pedido; desde tablet se ve siempre. */
export default function MobileMore({ label, children, className = "text-indigo" }: { label: string; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={`flex min-h-[44px] w-full items-center justify-between gap-3 text-left text-sm font-semibold md:hidden ${className}`}
      >
        {open ? "Ocultar" : label}
        <span aria-hidden="true" className={`text-lg transition-transform duration-200 ease-out-strong ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      <div id={id} className={open ? undefined : "max-md:hidden"}>{children}</div>
    </div>
  );
}
