import { NextResponse } from "next/server";

const LIMITS: Record<string, number> = {
  audience: 20,
  name: 120,
  email: 160,
  phone: 40,
  company: 160,
  role: 120,
  size: 40,
  interest: 120,
  certification: 120,
  message: 3000,
  page: 200,
};

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Campo trampa: las personas no lo ven, los robots lo llenan
  if (body.website) return NextResponse.json({ ok: true });

  const lead: Record<string, string> = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = body[key];
    lead[key] = typeof value === "string" ? value.trim().slice(0, max) : "";
  }
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    // Google Apps Script responde 200 aunque falle (devuelve una página de error): se revisa el contenido
    const reply = (await res.text()).trim();
    if (!res.ok || reply.startsWith("<") || /"ok"\s*:\s*false/.test(reply)) throw new Error(String(res.status));
  } catch {
    return NextResponse.json({ error: "delivery" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
