import Image from "next/image";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-ink pt-20 text-white">
      <div className="container-lab">
        <div className="grid gap-12 border-b border-white/10 pb-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo-white-icon.png"
                alt="Next Idea Lab"
                width={100}
                height={105}
                className="h-9 w-auto object-contain"
              />
              <span className="font-display text-xl font-normal leading-none text-white">
                Next Idea Lab<span className="text-mint">.</span>
              </span>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/50">
              Training &amp; Consultancy. Inspirando mentes, potenciando equipos,
              transformando organizaciones.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
              Navegación
            </p>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-white/60">
              <li><a href="#nosotros" className="hover:text-mint">Nosotros</a></li>
              <li><a href="#servicios" className="hover:text-mint">Servicios</a></li>
              <li><a href="#enfoque" className="hover:text-mint">Enfoque</a></li>
              <li><a href="#partners" className="hover:text-mint">Certificaciones</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
              Compañía
            </p>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-white/60">
              <li><a href="#trainer" className="hover:text-mint">Nuestro Trainer</a></li>
              <li><a href="#contacto" className="hover:text-mint">Contacto</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
              Síguenos
            </p>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-white/60">
              <li>
                <a
                  href="https://www.instagram.com/nextidealabpe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-mint"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/nextidealabpe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-mint"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-8 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>Copyright © {YEAR}, Next Idea Lab. Todos los derechos reservados.</p>
          <p>Perú · Ecuador · Colombia</p>
        </div>
      </div>
    </footer>
  );
}
