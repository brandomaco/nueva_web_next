"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { AT_YOUR_PACE, INTERESTS, KAIZEN_CIP, type Audience } from "@/lib/content";
import { PREFILL_EVENT, type Prefill } from "@/lib/prefill";
import { SITE, whatsappLink } from "@/lib/site";
import { trackLead } from "./Analytics";

type Status = "idle" | "sending" | "sent" | "error";

const EMPTY = { name: "", email: "", phone: "", company: "", role: "", size: "", interest: "", certification: "", message: "", website: "" };

// La lista muestra tipos de servicio; si se llega desde una certificación, su nombre se guarda aparte
function pickInterest(audience: Audience, value: string) {
  const known = !value || INTERESTS[audience].includes(value);
  if (known) return { interest: value, certification: "" };
  // Kaizen se estudia a tu ritmo; las demás certificaciones son entrenamientos
  const kaizen = value === "Certificación Kaizen CIP" || value === KAIZEN_CIP.name;
  return { interest: kaizen ? AT_YOUR_PACE : INTERESTS[audience][0], certification: value };
}

const field =
  "min-h-[48px] w-full rounded-xl border border-ink/20 bg-white px-4 text-base text-ink placeholder:text-ink/40 transition-colors duration-150 focus:border-indigo aria-[invalid=true]:border-red-600";

export default function LeadForm({ audience: initial = "empresa", interest = "", enroll = false }: { audience?: Audience; interest?: string; enroll?: boolean }) {
  const [audience, setAudience] = useState<Audience>(initial);
  const [form, setForm] = useState({ ...EMPTY, ...pickInterest(initial, interest) });
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [more, setMore] = useState(false);
  const lastMessage = useRef("");
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") doneRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const data = (e as CustomEvent<Prefill>).detail;
      const previous = lastMessage.current;
      if (data.message) lastMessage.current = data.message;
      setStatus("idle");
      if (data.audience) setAudience(data.audience);
      setForm((f) => ({
        ...f,
        ...(data.interest !== undefined ? pickInterest(data.audience ?? "profesional", data.interest) : data.audience ? { interest: "", certification: "" } : {}),
        // Nunca pisa un texto que la persona haya escrito
        message: data.message && (f.message === "" || f.message === previous) ? data.message : f.message,
      }));
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value, ...(name === "interest" ? { certification: "" } : {}) }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: "" }));
  }

  const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  function checkEmail() {
    if (form.email && !emailOk(form.email)) setErrors((x) => ({ ...x, email: "Revisa tu correo: debe verse como nombre@empresa.com." }));
  }

  function checkPhone() {
    if (form.phone && form.phone.replace(/\D/g, "").length < 6) setErrors((x) => ({ ...x, phone: "Escribe el número completo o déjalo vacío." }));
  }

  const subject = () => `${enroll ? "Solicitud de inscripción" : "Solicitud de propuesta"}: ${form.certification || form.interest || (audience === "empresa" ? "empresa" : "profesional")}`;

  function details(): [string, string][] {
    const company = audience === "empresa";
    return (
      [
        ["Celular", form.phone],
        ["Organización", company ? form.company : ""],
        ["Cargo", company ? form.role : ""],
        ["Participantes", company ? form.size : ""],
        ["Interés", form.interest],
        ["Certificación", form.certification],
        ["Mensaje", form.message],
      ] as [string, string][]
    ).filter(([, value]) => value);
  }

  const requestText = () => [subject(), `Nombre: ${form.name}`, `Correo: ${form.email}`, ...details().map(([k, v]) => `${k}: ${v}`)].join("\n");

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found: Record<string, string> = {};
    if (!form.name.trim()) found.name = "Escribe tu nombre.";
    if (!emailOk(form.email)) found.email = "Escribe un correo válido, como nombre@empresa.com.";
    if (form.phone && form.phone.replace(/\D/g, "").length < 6) found.phone = "Escribe el número completo o déjalo vacío.";
    if (audience === "empresa" && !form.company.trim()) found.company = "Escribe el nombre de tu organización.";
    if (!accepted) found.accepted = "Necesitamos tu autorización para contactarte.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, audience, page: window.location.pathname }),
      });
      if (res.ok) {
        trackLead();
        setStatus("sent");
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} role="status" className="flex min-h-[420px] flex-col items-center justify-center rounded-xl border border-ink/10 bg-white p-10 text-center">
        <span className="h-3 w-3 rounded-full bg-mint" />
        <p className="mt-6 font-display font-semibold text-2xl text-ink">¡Mensaje enviado!</p>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/70">
          {`Gracias, ${form.name.trim().split(" ")[0]}. Recibimos tu solicitud y te escribiremos a ${form.email.trim()} ${enroll ? "con los detalles para inscribirte" : "para conversar y enviarte la propuesta"}.`}
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({ ...EMPTY, ...pickInterest(audience, interest) });
            setAccepted(false);
            setStatus("idle");
          }}
          className="btn-ghost mt-8"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  const label = "text-sm font-semibold text-ink/80";
  const invalid = (name: string) => ({ "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `error-${name}` : undefined });
  const errorText = (name: string) =>
    errors[name] ? (
      <span id={`error-${name}`} className="text-sm text-red-700">
        {errors[name]}
      </span>
    ) : null;

  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-busy={status === "sending"} className="rounded-xl border border-ink/10 bg-white p-5 md:p-10">
      <div role="group" aria-label="¿Para quién es la solicitud?" className="grid grid-cols-2 gap-1 rounded-full bg-paper p-1">
        {(["empresa", "profesional"] as const).map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={audience === a}
            onClick={() => {
              setAudience(a);
              setForm((f) => ({ ...f, interest: "", certification: "" }));
              setErrors({});
            }}
            className="min-h-[44px] rounded-full text-sm font-semibold text-ink/60 transition-[background-color,color,transform] duration-150 ease-out-strong active:scale-[0.98] aria-pressed:bg-ink aria-pressed:text-white"
          >
            {a === "empresa" ? "Para mi empresa" : "Para mí"}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-5">
        <label className="flex flex-col gap-2">
          <span className={label}>Nombre y apellido</span>
          <input name="name" maxLength={120} value={form.name} onChange={update} autoComplete="name" className={field} {...invalid("name")} />
          {errorText("name")}
        </label>
        <label className="flex flex-col gap-2">
          <span className={label}>{audience === "empresa" ? "Correo corporativo" : "Correo"}</span>
          <input name="email" type="email" maxLength={160} value={form.email} onChange={update} onBlur={checkEmail} autoComplete="email" className={field} {...invalid("email")} />
          {errorText("email")}
        </label>
        <label className="flex flex-col gap-2">
          <span className={label}>
            Celular <span className="font-normal text-ink/50">(opcional)</span>
          </span>
          <input name="phone" type="tel" maxLength={40} value={form.phone} onChange={update} onBlur={checkPhone} autoComplete="tel" className={field} {...invalid("phone")} />
          {errorText("phone")}
        </label>
        {audience === "empresa" && (
          <>
            <label className="flex flex-col gap-2">
              <span className={label}>Organización</span>
              <input name="company" maxLength={160} value={form.company} onChange={update} autoComplete="organization" className={field} {...invalid("company")} />
              {errorText("company")}
            </label>
            {more ? (
              <>
            <label className="flex flex-col gap-2">
              <span className={label}>
                Cargo <span className="font-normal text-ink/50">(opcional)</span>
              </span>
              <input name="role" value={form.role} onChange={update} autoComplete="organization-title" className={field} />
            </label>
            <label className="flex flex-col gap-2">
              <span className={label}>
                Participantes <span className="font-normal text-ink/50">(opcional)</span>
              </span>
              <select name="size" value={form.size} onChange={update} className={field}>
                <option value="">Selecciona</option>
                <option>1 a 10</option>
                <option>11 a 30</option>
                <option>31 a 100</option>
                <option>Más de 100</option>
              </select>
            </label>
              </>
            ) : (
              <button type="button" onClick={() => setMore(true)} className="min-h-[44px] justify-self-start text-left text-sm font-semibold text-indigo md:col-span-2">
                + Añadir cargo y número de participantes (opcional)
              </button>
            )}
          </>
        )}
        <label className="flex flex-col gap-2 md:col-span-2">
          <span className={label}>¿Qué te interesa?</span>
          <select name="interest" value={form.interest} onChange={update} className={field}>
            <option value="">Selecciona una opción</option>
            {INTERESTS[audience].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {form.certification && (
            <span className="text-sm text-ink/70">
              Elegiste: <strong className="font-semibold text-ink">{form.certification}</strong>
            </span>
          )}
        </label>
        <label className="flex flex-col gap-2 md:col-span-2">
          <span className={label}>
            Cuéntanos más <span className="font-normal text-ink/50">(opcional)</span>
          </span>
          <textarea
            name="message"
            value={form.message}
            onChange={update}
            rows={3}
            maxLength={3000}
            placeholder={audience === "empresa" ? "Tu reto, tu equipo y en qué plazo quieres empezar." : "Tu objetivo profesional o tus preguntas."}
            className={`${field} py-3`}
          />
        </label>
      </div>

      <input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0" />

      <label className="mt-6 flex min-h-[44px] items-start gap-3 text-sm leading-relaxed text-ink/70">
        <input
          type="checkbox"
          name="accepted"
          checked={accepted}
          onChange={(e) => {
            setAccepted(e.target.checked);
            setErrors((x) => ({ ...x, accepted: "" }));
          }}
          className="mt-1 h-5 w-5 flex-shrink-0 accent-indigo"
          {...invalid("accepted")}
        />
        <span>
          Autorizo a {SITE.name} a contactarme sobre mi solicitud, según la{" "}
          <Link href="/privacidad" className="inline-block py-2.5 underline decoration-mint decoration-2 underline-offset-4">política de privacidad</Link>.
        </span>
      </label>
      {errorText("accepted")}

      {status === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-800">
          No pudimos enviar tu solicitud. Inténtalo otra vez
          {SITE.whatsapp && (
            <>
              {" "}o{" "}
              <a href={whatsappLink(requestText())} target="_blank" rel="noopener noreferrer" className="font-semibold underline">envíala por WhatsApp</a>
            </>
          )}
          . También puedes escribir a {SITE.email}.
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-primary mt-8 w-full justify-center disabled:cursor-wait disabled:opacity-60">
        {status === "sending" ? "Enviando…" : "Enviar"}
      </button>
      <p className="mt-3 text-center text-xs text-ink/55">{enroll ? "Escribirnos no te compromete a nada." : "Sin costo ni compromiso."}</p>
    </form>
  );
}
