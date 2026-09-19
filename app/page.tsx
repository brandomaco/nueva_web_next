import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Values from "@/components/Values";
import Services from "@/components/Services";
import Approach from "@/components/Approach";
import Trainer from "@/components/Trainer";
import Partners from "@/components/Partners";
import Courses from "@/components/Courses";
import WhyUs from "@/components/WhyUs";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Manifesto />
      <Values />
      <Services />
      <Approach />
      <Trainer />
      <Partners />
      <Courses />
      <WhyUs />
      <Clients />
      <Contact />
      <Footer />
    </main>
  );
}
