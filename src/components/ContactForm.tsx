"use client";

import { useState, type FormEvent } from "react";
import { services, site, type ServiceId } from "@/lib/site";

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

function isServiceId(value: string): value is ServiceId {
  return services.some((service) => service.id === value);
}

/**
 * Contact form with no backend: on submit it composes an email in the
 * visitor's own mail app (mailto:). Nothing is sent or stored by this site.
 * To use a real form endpoint later, replace handleSubmit only.
 */
export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [form, setForm] = useState<FormState>({
    ...initialState,
    service: isServiceId(defaultService) ? defaultService : "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  function update(field: keyof FormState) {
    return (event: { target: { value: string } }) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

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
      return;
    }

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

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  const inputClass =
    "mt-1.5 w-full rounded-sm border bg-white px-3 py-2.5 text-base text-ink placeholder:text-smoke/70";
  const errorClass = "border-red-700";
  const okClass = "border-sand";
  const labelClass = "block text-sm font-semibold";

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

      <button
        type="submit"
        className="w-full rounded-sm bg-accent-strong px-6 py-3.5 font-display text-base font-bold text-white transition-colors hover:bg-ink sm:w-auto"
      >
        Compose email to {site.name}
      </button>
      <p className="text-sm leading-relaxed text-smoke">
        This opens your email app with the message ready to send to{" "}
        <span className="font-medium text-ink">{site.email}</span>. Nothing is stored on this
        website.
      </p>
    </form>
  );
}
