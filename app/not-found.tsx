import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero eyebrow="Error 404" title="No encontramos esta página." text="Puede que haya cambiado de dirección. Sigue desde aquí:">
      <Link href="/" className="btn-light justify-center">Ir al inicio</Link>
      <Link href="/#contacto" className="btn-outline-light justify-center">Contáctanos</Link>
    </PageHero>
  );
}
