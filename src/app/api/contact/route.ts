import { Resend } from "resend";
import { services, site } from "@/lib/site";

/**
 * Contact form endpoint (no secrets in code — see .env.example):
 *   RESEND_API_KEY       Resend API key (server-only env var)
 *   CONTACT_FROM_EMAIL   verified-domain sender, e.g.
 *                        "DeQuadraTech Website <contact@dequadratech.com>"
 *                        Falls back to onboarding@resend.dev (test mode:
 *                        can only deliver to the Resend account owner).
 *
 * Security posture (security-and-hardening skill): never trust the client —
 * every field is re-validated and length-capped here, header-bound values
 * have CR/LF stripped, a honeypot field silently absorbs bots, and a
 * best-effort per-IP rate limit (in-memory; ephemeral per serverless
 * instance) slows abuse. Visitor replies go to Reply-To, never From.
 */

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const str = (value: unknown, max: number) =>
    typeof value === "string" ? value.trim().slice(0, max) : "";

  const name = oneLine(str(data.name, 100));
  const email = str(data.email, 254);
  const company = oneLine(str(data.company, 200));
  const serviceId = str(data.service, 50);
  const message = str(data.message, 5000);
  const honeypot = str(data.website, 200);

  // Bots that fill the hidden field get a convincing-but-empty success.
  if (honeypot) {
    return Response.json({ ok: true });
  }

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please tell us your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10)
    errors.message = "A sentence or two about your needs helps us reply well.";
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { ok: false, error: "Too many messages just now. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not configured");
    return Response.json(
      {
        ok: false,
        error: `Our message service is not configured yet. Please email us directly at ${site.email}.`,
      },
      { status: 503 },
    );
  }

  const serviceLabel =
    services.find((service) => service.id === serviceId)?.title ?? "General enquiry";
  const subject = `Website enquiry — ${serviceLabel} — ${name}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "—"}`,
    `Service: ${serviceLabel}`,
    "",
    message,
  ].join("\n");
  const html = [
    `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
    `<p><strong>Company:</strong> ${escapeHtml(company || "—")}</p>`,
    `<p><strong>Service:</strong> ${escapeHtml(serviceLabel)}</p>`,
    `<p>${escapeHtml(message).replaceAll("\n", "<br>")}</p>`,
  ].join("\n");

  const resend = new Resend(apiKey);
  const { data: sent, error } = await resend.emails.send({
    from:
      process.env.CONTACT_FROM_EMAIL ??
      "DeQuadraTech Website <onboarding@resend.dev>",
    to: [site.email],
    replyTo: email,
    subject,
    text,
    html,
  });

  if (error) {
    console.error("Contact form: Resend send failed", error);
    return Response.json(
      {
        ok: false,
        error: `We couldn't send that just now. Please email us directly at ${site.email}.`,
      },
      { status: 502 },
    );
  }

  return Response.json({ ok: true, id: sent?.id ?? null });
}
