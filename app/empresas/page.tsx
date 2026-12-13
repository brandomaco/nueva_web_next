import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceList from "@/components/ServiceList";
import Proof from "@/components/Proof";
import CicloNext from "@/components/CicloNext";
import Faq from "@/components/Faq";
import { PHOTOS } from "@/lib/photos";
import LeadSection from "@/components/LeadSection";
import { COMPANY_FAQ, COMPANY_SERVICES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Capacitación y consultoría ágil para empresas",
  description: "Entrenamientos a medida, consultoría de transformación ágil y cultural, coaching y mentoría para equipos. Solicita tu propuesta.",
  alternates: { canonical: "/empresas" },
};

export default function Empresas() {
  return (
    <>
      <PageHero
        eyebrow="Para empresas"
        photo={PHOTOS.empresas}
        title={<>Convierte la estrategia en prácticas que tu equipo <span className="text-mint">sí usa</span>.</>}
        text="Programas a medida, consultoría, coaching y mentoría en agilidad, liderazgo, cultura e Inteligencia Artificial."
      >
        <a href="#contacto" className="btn-light justify-center">Contáctanos</a>
      </PageHero>
      <ServiceList colorful label="Soluciones para empresas" title="El formato correcto para cada reto." services={COMPANY_SERVICES} audience="empresa" />
      <CicloNext />
      <Proof />
      <Faq dark items={COMPANY_FAQ} />
      <LeadSection audience="empresa" title="Cuéntanos el reto de tu organización." />
    </>
  );
}
