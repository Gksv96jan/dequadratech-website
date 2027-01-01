"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services, site, type ServiceId } from "@/lib/site";

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  /** Honeypot: humans never see or fill this; bots that do are dropped server-side. */
  website: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
  website: "",
};

function isServiceId(value: string): value is ServiceId {
  return services.some((service) => service.id === value);
}

/**
 * Contact form: primary path POSTs to /api/contact (Resend-backed, see
 * src/app/api/contact/route.ts) so the visitor just presses Send here.
 * Fallbacks compose the same message in the visitor's own mail app
 * (mailto:) or Gmail web compose. Nothing is stored by this site beyond
 * the email itself.
 */
export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [form, setForm] = useState<FormState>({
    ...initialState,
    service: isServiceId(defaultService) ? defaultService : "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) {
      successRef.current?.focus();
    }
  }, [sent]);

  function update(field: keyof FormState) {
    return (event: { target: { value: string } }) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };
  }

  function validate(): boolean {

    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please tell us your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "A sentence or two about your needs helps us reply well.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      // Move keyboard/screen-reader focus to the first problem field.
      const fieldIds: Partial<Record<keyof FormState, string>> = {
        name: "contact-name",
        email: "contact-email",
        message: "contact-message",
      };
      const firstInvalid = (Object.keys(fieldIds) as (keyof FormState)[]).find(
        (field) => nextErrors[field],
      );
      if (firstInvalid) {
        document.getElementById(fieldIds[firstInvalid] ?? "")?.focus();
      }
      return false;
    }
    return true;
  }

  function composeEmail(target: "mailto" | "gmail") {
    const serviceLabel =
      services.find((service) => service.id === form.service)?.title ?? "General enquiry";
    const subject = `Website enquiry — ${serviceLabel} — ${form.name.trim()}`;
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Company: ${form.company.trim() || "—"}`,
      `Service: ${serviceLabel}`,
      "",
      form.message.trim(),
    ].join("\n");

    if (target === "gmail") {
      const url =
        `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=${encodeURIComponent(site.email)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) {
      return;
    }
    setSending(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          service: form.service,
          message: form.message.trim(),
          website: form.website,
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        errors?: Partial<Record<keyof FormState, string>>;
      } | null;
      if (response.ok && data?.ok) {
        setForm({ ...initialState, service: form.service });
        setErrors({});
        setSent(true);
        return;
      }
      if (data?.errors) {
        setErrors(data.errors);
      }
      setSubmitError(
        data?.error ??
          `We couldn't send your message just now. Please email us directly at ${site.email}.`,
      );
    } catch {
      setSubmitError(
        `We couldn't send your message just now. Please email us directly at ${site.email}.`,
      );
    } finally {
      setSending(false);
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-sm border bg-white px-3 py-2.5 text-base text-ink placeholder:text-smoke/70";
  const errorClass = "border-red-700";
  const okClass = "border-sand";
  const labelClass = "block text-sm font-semibold";

  if (sent) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-sm border border-sand bg-cream p-6 outline-none sm:p-8"
      >
        <h3 className="font-display text-2xl font-bold">Thanks — message sent.</h3>
        <p className="mt-3 leading-relaxed text-ink/80">
          We’ve received it at{" "}
          <span className="font-medium text-ink">{site.email}</span> and will reply to the
          email address you gave us.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-sm border-2 border-accent-strong px-5 py-2.5 font-display font-bold text-accent-strong transition-colors hover:bg-accent-strong hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your name <span aria-hidden="true" className="text-accent-strong">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`${inputClass} ${errors.name ? errorClass : okClass}`}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-sm font-medium text-red-800">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email <span aria-hidden="true" className="text-accent-strong">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${inputClass} ${errors.email ? errorClass : okClass}`}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-sm font-medium text-red-800">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-company" className={labelClass}>
            Company <span className="font-normal text-smoke">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={update("company")}
            className={`${inputClass} ${okClass}`}
          />
        </div>
        <div>
          <label htmlFor="contact-service" className={labelClass}>
            What do you need help with?
          </label>
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={update("service")}
            className={`${inputClass} ${okClass}`}
          >
            <option value="">Not sure yet — general enquiry</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Tell us about your needs{" "}
          <span aria-hidden="true" className="text-accent-strong">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={update("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
          className={`${inputClass} ${errors.message ? errorClass : okClass}`}
          placeholder="For example: we are a 25-person team, our email and files are scattered, and laptops are due for replacement this year."
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-sm font-medium text-red-800">
            {errors.message}
          </p>
        ) : (
          <p id="contact-message-hint" className="mt-1.5 text-sm text-smoke">
            Two or three sentences is plenty to start.
          </p>
        )}
      </div>

      {/* Honeypot: hidden from humans, skipped by keyboard. */}
      <div aria-hidden="true" className="sr-only">
        <label>
          Leave this field empty
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={update("website")}
          />
        </label>
      </div>

      {submitError && (
        <p
          role="alert"
          className="rounded-sm border border-red-800 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
        >
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-sm bg-accent-strong px-6 py-3.5 font-display text-base font-bold text-white transition-colors hover:bg-ink disabled:cursor-wait disabled:opacity-60 sm:w-auto"
      >
        {sending ? "Sending…" : "Send message"}
      </button>

      {/* Fallbacks only appear if sending fails, keeping the normal form to one button. */}
      {submitError && (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-smoke">Prefer your own email app?</span>
          <button
            type="button"
            onClick={() => {
              if (validate()) {
                composeEmail("mailto");
              }
            }}
            className="rounded-sm border-2 border-sand px-4 py-2 text-sm font-semibold transition-colors hover:border-accent-strong hover:text-accent-strong"
          >
            Email via your app
          </button>
          <button
            type="button"
            onClick={() => {
              if (validate()) {
                composeEmail("gmail");
              }
            }}
            className="rounded-sm border-2 border-sand px-4 py-2 text-sm font-semibold transition-colors hover:border-accent-strong hover:text-accent-strong"
          >
            Open in Gmail
          </button>
        </div>
      )}
      <p className="text-sm leading-relaxed text-smoke">
        Pressing Send delivers your message to{" "}
        <span className="font-medium text-ink">{site.email}</span> right away — no email
        app needed.
      </p>
    </form>
  );
}
