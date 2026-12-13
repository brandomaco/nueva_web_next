"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** En celular, "Contáctanos" siempre a mano: aparece al bajar y se oculta al llegar al formulario o al pie. */
export default function MobileCta() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [href, setHref] = useState("#contacto");

  useEffect(() => {
    const update = () => {
      const form = document.getElementById("contacto");
      setHref(form ? "#contacto" : "/#contacto");
      const footer = document.querySelector("footer");
      const reached = (el: Element | null) => !!el && el.getBoundingClientRect().top < window.innerHeight - 80;
      // El Diagnóstico tiene su propio botón, que además llena el formulario
      const panel = document.querySelector("#diagnostico [data-panel]")?.getBoundingClientRect();
      const inDiagnostic = !!panel && panel.top < window.innerHeight - 160 && panel.bottom > 160;
      setShow(window.scrollY > 500 && !inDiagnostic && !reached(form) && !reached(footer));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 px-6 pt-3 backdrop-blur-md transition-[transform,visibility] duration-200 ease-out-strong lg:hidden ${show ? "visible translate-y-0" : "invisible translate-y-full"}`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <a href={href} className="btn-primary w-full justify-center">Contáctanos</a>
    </div>
  );
}
