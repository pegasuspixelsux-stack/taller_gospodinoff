"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import { BUSINESS } from "@/lib/business";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Button } from "@/components/ui/button";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Ingresá tu nombre.";
  if (!values.email.trim()) {
    errors.email = "Ingresá tu email.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Ingresá un email válido.";
  }
  if (!values.message.trim()) errors.message = "Contanos qué necesitás.";
  return errors;
}

function buildMailtoHref(values: FormValues): string {
  const subject = `Consulta de ${values.name || "un cliente"} — ${BUSINESS.name}`;
  const bodyLines = [
    values.message,
    "",
    `Nombre: ${values.name}`,
    `Email: ${values.email}`,
    values.phone ? `Teléfono: ${values.phone}` : null,
  ].filter((line): line is string => line !== null);
  const params = new URLSearchParams({ subject, body: bodyLines.join("\n") });
  return `mailto:${BUSINESS.email}?${params.toString()}`;
}

const INITIAL_VALUES: FormValues = { name: "", email: "", phone: "", message: "" };

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});

  const errors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(field: keyof FormValues) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
    };
  }

  function handleBlur(field: keyof FormValues) {
    return () => setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function markAllTouched() {
    setTouched({ name: true, email: true, phone: true, message: true });
  }

  return (
    <section id="contacto" className="bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Contacto"
            title="Escribinos o llamanos"
            description="Respondemos por teléfono, email o en el taller. Contanos qué necesita tu auto."
          />

          <form className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-1">
              <label htmlFor="contact-name" className="text-sm font-medium text-ink">
                Nombre
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange("name")}
                onBlur={handleBlur("name")}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-steel"
              />
              {touched.name && errors.name ? (
                <p className="text-xs text-red-600">{errors.name}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="contact-email" className="text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange("email")}
                onBlur={handleBlur("email")}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-steel"
              />
              {touched.email && errors.email ? (
                <p className="text-xs text-red-600">{errors.email}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="contact-phone" className="text-sm font-medium text-ink">
                Teléfono <span className="text-ink/40">(opcional)</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={handleChange("phone")}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-steel"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="contact-message" className="text-sm font-medium text-ink">
                Mensaje
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={handleChange("message")}
                onBlur={handleBlur("message")}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-steel"
              />
              {touched.message && errors.message ? (
                <p className="text-xs text-red-600">{errors.message}</p>
              ) : null}
            </div>

            <Button
              href={isValid ? buildMailtoHref(values) : undefined}
              variant="primary"
              onClick={markAllTouched}
              className={isValid ? "mt-2" : "mt-2 opacity-60"}
            >
              Enviar mensaje
            </Button>
            <p className="text-xs text-ink/50">
              Se abrirá tu programa de email para enviar el mensaje a {BUSINESS.email}.
            </p>
          </form>
        </div>

        <div className="flex flex-col gap-6">
          <ImagePlaceholder
            label="Placeholder: mapa de ubicación"
            aspectRatio="4/3"
            className="rounded-2xl border-line bg-line/40 text-ink/40"
          />
          <div className="flex flex-col gap-2 text-sm text-ink/70">
            <p className="font-semibold text-ink">{BUSINESS.name}</p>
            <p>{BUSINESS.address}</p>
            <p>
              <a href={BUSINESS.phoneHref} className="text-steel hover:underline">
                {BUSINESS.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${BUSINESS.email}`} className="text-steel hover:underline">
                {BUSINESS.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
