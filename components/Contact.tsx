"use client";

import { FormEvent, useState } from "react";
import { Reveal } from "./Reveal";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/nextidealabpe" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nextidealabpe" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Contacto desde la web — ${form.name || "Nueva consulta"}`);
    const body = encodeURIComponent(
      `Nombre: ${form.name}\nEmpresa: ${form.company}\nEmail: ${form.email}\n\nMensaje:\n${form.message}`
    );
    window.location.href = `mailto:administracion@nextidealab.com.pe?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contacto" className="bg-sand py-28 md:py-36">
      <div className="container-lab grid gap-16 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <span className="section-label">Contáctanos</span>
          <h2 className="mt-6 text-balance font-display text-4xl font-light leading-[1.1] text-ink md:text-5xl">
            Estamos listos para impulsarte al{" "}
            <span className="italic text-indigo">siguiente nivel.</span>
          </h2>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-ink/60">
            Cuéntanos tu reto de formación, liderazgo o transformación cultural.
            Te responderemos en menos de 48 horas hábiles.
          </p>

          <div className="mt-12 flex gap-4 border-t border-ink/10 pt-8">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-sm border border-ink/10 bg-white p-12 text-center">
              <span className="h-3 w-3 rounded-full bg-mint" />
              <p className="mt-6 font-display text-2xl text-ink">
                Gracias, {form.name.split(" ")[0] || ""}.
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/60">
                Abrimos tu cliente de correo para confirmar el envío. Si no ocurrió
                automáticamente, escríbenos a{" "}
                <a href="mailto:administracion@nextidealab.com.pe" className="underline decoration-mint underline-offset-4">
                  administracion@nextidealab.com.pe
                </a>
                .
              </p>
              <button
                onClick={() => setSent(false)}
                className="btn-ghost mt-8"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-sm border border-ink/10 bg-white p-8 md:p-10">
              <div className="grid gap-6 md:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink/50">
                    Nombre
                  </span>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Tu nombre completo"
                    className="border-b border-ink/20 bg-transparent py-3 text-ink placeholder:text-ink/30 focus:border-indigo focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink/50">
                    Empresa
                  </span>
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Nombre de tu organización"
                    className="border-b border-ink/20 bg-transparent py-3 text-ink placeholder:text-ink/30 focus:border-indigo focus:outline-none"
                  />
                </label>
              </div>

              <label className="mt-6 flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink/50">
                  Correo electrónico
                </span>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="tu@empresa.com"
                  className="border-b border-ink/20 bg-transparent py-3 text-ink placeholder:text-ink/30 focus:border-indigo focus:outline-none"
                />
              </label>

              <label className="mt-6 flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink/50">
                  ¿Cómo podemos ayudarte?
                </span>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Cuéntanos sobre tu equipo, objetivos y plazos."
                  className="resize-none border-b border-ink/20 bg-transparent py-3 text-ink placeholder:text-ink/30 focus:border-indigo focus:outline-none"
                />
              </label>

              <button type="submit" className="btn-primary mt-8 w-full justify-center md:w-auto">
                Enviar mensaje
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
