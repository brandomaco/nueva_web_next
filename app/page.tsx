import BookBand from "@/components/BookBand";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Paths from "@/components/Paths";
import Diagnostic from "@/components/Diagnostic";
import Book from "@/components/Book";
import Approach from "@/components/Approach";
import Proof from "@/components/Proof";
import Courses from "@/components/Courses";
import Trainer from "@/components/Trainer";
import Partners from "@/components/Partners";
import LeadSection from "@/components/LeadSection";
import Testimonials from "@/components/Testimonials";

// Actualiza el estado de las fechas de cursos una vez al día
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <BookBand />
      <Hero />
      <Clients />
      <Diagnostic />
      <Paths />
      <Book />
      <Approach />
      <Proof />
      <Partners />
      <Courses limit={3} />
      <Trainer />
      <Testimonials />
      <LeadSection />
    </>
  );
}
