"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const META = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const LINKEDIN = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID;
const KEY = "nil-consent";

type Tracker = Window & { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };

export function trackLead() {
  const w = window as Tracker;
  w.gtag?.("event", "generate_lead");
  w.fbq?.("track", "Lead");
}

/** Carga la medición solo si hay identificadores configurados y la persona acepta. */
export default function Analytics() {
  const [consent, setConsent] = useState<string | null>("pending");
  const enabled = Boolean(GA || META || LINKEDIN);

  useEffect(() => setConsent(localStorage.getItem(KEY)), []);

  if (!enabled || consent === "pending") return null;

  function decide(value: "yes" | "no") {
    localStorage.setItem(KEY, value);
    setConsent(value);
  }

  if (consent === null) {
    return (
      <div role="region" aria-label="Aviso de cookies" className="fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-2xl flex-col gap-4 rounded-xl border border-ink/10 bg-white p-5 shadow-lg md:flex-row md:items-center">
        <p className="flex-1 text-sm text-ink/70">Usamos cookies de medición para mejorar la web y nuestras campañas. Tú decides.</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => decide("no")} className="btn-ghost">Rechazar</button>
          <button type="button" onClick={() => decide("yes")} className="btn-primary">Aceptar</button>
        </div>
      </div>
    );
  }

  if (consent !== "yes") return null;

  return (
    <>
      {GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA}');`}</Script>
        </>
      )}
      {META && (
        <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META}');fbq('track','PageView');`}</Script>
      )}
      {LINKEDIN && (
        <Script id="linkedin" strategy="afterInteractive">{`window._linkedin_data_partner_ids=['${LINKEDIN}'];(function(){var s=document.getElementsByTagName('script')[0],b=document.createElement('script');b.async=true;b.src='https://snap.licdn.com/li.lms-analytics/insight.min.js';s.parentNode.insertBefore(b,s)})();`}</Script>
      )}
    </>
  );
}
