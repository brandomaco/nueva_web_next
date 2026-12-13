import type { Metadata } from "next";
import Courses from "@/components/Courses";
import LeadSection from "@/components/LeadSection";
import PageHero from "@/components/PageHero";
import KaizenFeature from "@/components/KaizenFeature";
import { PHOTOS } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Certificaciones de Management 3.0 y Certiprof",
  description: "Workshops oficiales de Management 3.0, certificaciones de Certiprof y la certificación Kaizen, en línea.",
  alternates: { canonical: "/cursos" },
};

export const revalidate = 86400;

export default function Cursos() {
  return (
    <>
      <PageHero
        eyebrow="Certificaciones"
        photo={PHOTOS.certificaciones}
        title={<>Practica, certifícate y <span className="text-mint">aplica</span>.</>}
        text="Kaizen, Management 3.0 y Certiprof, en línea. Todas las certificaciones las dicta Brando Maco."
      >
        <a href="#contacto" className="btn-light justify-center">Contáctanos</a>
      </PageHero>
      <KaizenFeature />
      <Courses page />
      <LeadSection enroll audience="profesional" title="Dinos en qué te quieres certificar." />
    </>
  );
}
