import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ServiceList from "@/components/ServiceList";
import Faq from "@/components/Faq";
import { PHOTOS } from "@/lib/photos";
import Why from "@/components/Why";
import Rehearsal from "@/components/Rehearsal";
import LeadSection from "@/components/LeadSection";
import { PROFESSIONAL_FAQ, PROFESSIONAL_SERVICES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cursos y certificaciones ágiles para profesionales",
  description: "Workshops en línea y en vivo de Management 3.0, liderazgo ágil e Inteligencia Artificial. Certificaciones de Management 3.0 y Certiprof, y mentorías.",
  alternates: { canonical: "/profesionales" },
};

export const revalidate = 86400;

export default function Profesionales() {
  return (
    <>
      <PageHero
        eyebrow="Para profesionales"
        photo={PHOTOS.profesionales}
        title={<>Practica hoy las conversaciones que <span className="text-mint">liderarás mañana</span>.</>}
        text="Workshops en línea y en vivo, certificaciones de Management 3.0 y Certiprof, y mentorías para dar el siguiente paso en tu carrera."
      >
        <Link href="/cursos" className="btn-light justify-center">Ver certificaciones</Link>
        <a href="#contacto" className="btn-outline-light justify-center">Contáctanos</a>
      </PageHero>
      <Why />
      <Rehearsal />
      <ServiceList label="Formas de aprender" title="Elige cómo quieres avanzar." services={PROFESSIONAL_SERVICES} audience="profesional" />
      <Faq items={PROFESSIONAL_FAQ} />
      <LeadSection audience="profesional" title="Dinos qué quieres aprender." />
    </>
  );
}
