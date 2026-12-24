"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEvent, useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { SITE, whatsappLink, WHATSAPP_MENSAJE } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppButton";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/empresas", label: "Para empresas" },
  { href: "/profesionales", label: "Para profesionales" },
  { href: "/cursos", label: "Certificaciones" },
];

// La página del libro es HTML propio: se abre con <a>, no con <Link>
const BOOK = { href: "/ascendido-sin-manual", label: "Libro" };

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) =>
    (href === "/" && pathname === "/") ||
    (href === "/empresas" && pathname === "/empresas") ||
    (href === "/profesionales" && pathname === "/profesionales") ||
    (href === "/cursos" && (pathname.startsWith("/cursos") || pathname === "/certificacionkaizen"));

  // Estando ya en el inicio, "Inicio" y el logo suben al comienzo
  const goHome = (e: MouseEvent) => {
    if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setOpen(false);
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0 });
  };

  // La política de privacidad y la página 404 no tienen formulario propio
  const proposalHref = ["/", "/empresas", "/profesionales", "/cursos", "/certificacionkaizen"].includes(pathname) || pathname.startsWith("/cursos/") ? "#contacto" : "/#contacto";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-200 ease-out-strong ${
        scrolled || open ? "shadow-[0_1px_0_rgba(11,14,26,0.08)]" : ""
      }`}
    >
      <div className="container-lab flex h-20 items-center justify-between gap-4">
        <Link href="/" onClick={goHome} className="flex-shrink-0 py-2">
          <Image src="/images/logo.svg" alt="Next Idea Lab, inicio" width={446} height={72} priority className="h-7 w-auto sm:h-8" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-5 lg:flex xl:gap-9">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={link.href === "/" ? goHome : undefined}
              aria-current={isCurrent(link.href) ? "page" : undefined}
              className="relative py-2 text-sm font-medium text-ink/70 transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-indigo after:transition-transform after:duration-200 after:ease-out-strong hover:text-ink hover:after:scale-x-100 aria-[current=page]:text-ink aria-[current=page]:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={BOOK.href}
            className="relative py-2 text-sm font-medium text-ink/70 transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-indigo after:transition-transform after:duration-200 after:ease-out-strong hover:text-ink hover:after:scale-x-100"
          >
            {BOOK.label}
          </a>
        </nav>

        <a href={proposalHref} className="btn-primary hidden whitespace-nowrap lg:inline-flex">
          Contáctanos
        </a>

        <div className="flex items-center gap-1 lg:hidden">
          {SITE.whatsapp && (
            <a href={whatsappLink(WHATSAPP_MENSAJE)} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="flex h-11 w-11 items-center justify-center transition-transform duration-150 ease-out-strong active:scale-90">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white [&>svg]:h-5 [&>svg]:w-5">
                <WhatsAppIcon />
              </span>
            </a>
          )}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 transition-transform duration-150 ease-out-strong active:scale-90 lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          <span className={`h-[1.5px] w-6 transition-[transform,background-color] duration-200 ease-out-strong bg-ink ${open ? "translate-y-[3.75px] rotate-45" : ""}`} />
          <span className={`h-[1.5px] w-6 transition-[transform,background-color] duration-200 ease-out-strong bg-ink ${open ? "-translate-y-[3.75px] -rotate-45" : ""}`} />
        </button>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className={`h-[2px] origin-left bg-indigo transition-opacity duration-200 ${scrolled && !open ? "opacity-100" : "opacity-0"}`}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15, ease: [0.23, 1, 0.32, 1] } }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white lg:hidden"
          >
            <nav aria-label="Menú" className="container-lab flex flex-col pb-8">
              {LINKS.map((link) => (
                <Link key={link.href} href={link.href} onClick={link.href === "/" ? goHome : () => setOpen(false)} className="border-b border-ink/10 py-4 text-lg font-medium text-ink">
                  {link.label}
                </Link>
              ))}
              <a href={BOOK.href} onClick={() => setOpen(false)} className="border-b border-ink/10 py-4 text-lg font-medium text-ink">
                {BOOK.label}
              </a>
              <a href={proposalHref} onClick={() => setOpen(false)} className="btn-primary mt-6 justify-center">
                Contáctanos
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
