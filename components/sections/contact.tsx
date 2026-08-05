"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { SectionHeading } from "@/components/ui/section-heading";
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
  // mailto: query components are RFC 3986/6068 URIs, where "+" is a literal
  // plus sign, not a space — URLSearchParams' form-encoding (which turns
  // spaces into "+") garbles the subject/body in several desktop mail
  // clients. encodeURIComponent encodes spaces as %20, which is correct here.
  const subjectParam = encodeURIComponent(subject);
  const bodyParam = encodeURIComponent(bodyLines.join("\n"));
  return `mailto:${BUSINESS.email}?subject=${subjectParam}&body=${bodyParam}`;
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Native submission has nowhere to go (no backend) — always prevent it.
    // This also covers pressing Enter in a field, which wouldn't otherwise
    // trigger the Button's own onClick.
    event.preventDefault();
    markAllTouched();
    if (isValid) {
      window.location.href = buildMailtoHref(values);
    }
  }

  return (
    <section id="contacto" className="relative overflow-hidden bg-ink text-white">
      <Image
        src="/images/front.png"
        alt="Fachada del local de Taller Gospodinoff"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-ink/90 via-ink/80 to-ink/90" />
      <div className="relative z-20 mx-auto grid max-w-[1440px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <SectionHeading
            title="Consúltenos"
            description="Respondemos por teléfono, email o en el taller. Contanos qué necesita tu auto."
            tone="light"
          />

          <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1">
              <label htmlFor="contact-name" className="text-sm font-medium text-white">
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
              <label htmlFor="contact-email" className="text-sm font-medium text-white">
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
              <label htmlFor="contact-phone" className="text-sm font-medium text-white">
                Teléfono <span className="text-white/40">(opcional)</span>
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
              <label htmlFor="contact-message" className="text-sm font-medium text-white">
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
            <p className="text-xs text-white/50">
              Se abrirá tu programa de email para enviar el mensaje a {BUSINESS.email}.
            </p>
          </form>
        </div>

        <div className="flex flex-col gap-6">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6542.93675863642!2d-54.958289924257!3d-34.91978847425924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95751bede7300865%3A0x74237e1813a49ea7!2sTaller%20de%20mec%C3%A1nica%20multimarcas%20.%3AGospodinoff%3A.!5e0!3m2!1ses!2suy!4v1785956594393!5m2!1ses!2suy"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              className="aspect-[4/3] w-full"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Ubicación de Taller Gospodinoff en el mapa"
            />
          </div>
          <div className="flex flex-col gap-2 text-sm text-white/70">
            <p className="font-semibold text-white">{BUSINESS.name}</p>
            <p>{BUSINESS.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
