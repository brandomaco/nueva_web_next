"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#enfoque", label: "Enfoque" },
  { href: "#partners", label: "Certificaciones" },
  { href: "#cursos", label: "Cursos" },
  { href: "#trainer", label: "Trainer" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-sand/90 backdrop-blur-md shadow-[0_1px_0_rgba(11,14,26,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-lab flex h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <Image
            src="/images/logo-black-icon.png"
            alt="Next Idea Lab"
            width={100}
            height={105}
            className="h-7 w-auto object-contain"
            priority
          />
          <span className="font-display text-lg font-normal leading-none text-ink">
            Next Idea Lab<span className="text-mint">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink/70 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href="#contacto" className="btn-primary">
            Hablemos
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Abrir menú"
        >
          <span
            className={`h-[1.5px] w-6 bg-ink transition-all ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-[1.5px] w-6 bg-ink transition-all ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-sand lg:hidden"
          >
            <nav className="container-lab flex flex-col gap-1 pb-8 pt-2">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-ink/10 py-4 text-lg font-medium text-ink"
                >
                  {link.label}
                </a>
              ))}
              <a href="#contacto" onClick={() => setOpen(false)} className="btn-primary mt-5 justify-center">
                Hablemos
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
