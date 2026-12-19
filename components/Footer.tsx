import Image from "next/image";
import Link from "next/link";
import { SITE, whatsappLink } from "@/lib/site";
import Email from "./Email";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const heading = "text-xs font-semibold uppercase tracking-[0.14em] text-white/50";
  const link = "inline-block py-2.5 md:py-1 transition-colors duration-150 hover:text-mint";
  return (
    <footer className="bg-ink pt-12 text-white md:pt-20">
      <div className="container-lab">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 border-b border-white/10 pb-8 md:gap-12 md:pb-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Image src="/images/logo-dark.svg" alt="Next Idea Lab" width={446} height={72} className="h-9 w-auto" />
            <p className="mt-4 max-w-xs md:mt-6 text-sm leading-relaxed text-white/65">Practica el cambio. El laboratorio de agilidad, liderazgo e IA.</p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className={heading}>Soluciones</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 text-sm text-white/70 md:mt-4 md:block">
              <li><Link href="/empresas" className={link}>Para empresas</Link></li>
              <li><Link href="/profesionales" className={link}>Para profesionales</Link></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className={heading}>Certificaciones</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 text-sm text-white/70 md:mt-4 md:block">
              <li><Link href="/cursos#certiprof" className={link}>Certiprof</Link></li>
              <li><Link href="/cursos#cursos" className={link}>Management 3.0</Link></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className={heading}>Contacto</p>
            <ul className="mt-4 text-sm text-white/70">
              <li><a href={`mailto:${SITE.email}`} className={link}><Email /></a></li>
              {SITE.whatsapp && <li><a href={whatsappLink("Hola, quiero solicitar una propuesta.")} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp +51 944 335 240</a></li>}
              <li><a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a></li>
              <li><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-1 py-5 text-xs md:gap-3 md:py-8 text-white/55 md:flex-row md:items-center md:justify-between lg:pr-16">
          <p>© {YEAR} Next Idea Lab. Todos los derechos reservados.</p>
          <Link href="/privacidad" className="py-3 transition-colors duration-150 hover:text-mint md:py-0">Política de privacidad</Link>
        </div>
      </div>
    </footer>
  );
}
