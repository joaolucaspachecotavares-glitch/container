"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { studios } from "@/data/studios";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, interestFormWhatsAppMessage } from "@/lib/whatsapp";

interface FormValues {
  name: string;
  phone: string;
  email: string;
  unit: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  phone: "",
  email: "",
  unit: "Sem preferencia",
  message: "",
  consent: false,
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Informe seu nome completo.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = "Informe um telefone valido com DDD.";
  }

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "E-mail invalido.";
  }

  if (!values.consent) {
    errors.consent = "E preciso aceitar a politica de privacidade para continuar.";
  }

  return errors;
}

const fieldClass =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20";

export function InterestForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus("loading");

    // Estrategia sem backend: encaminha a conversa para o WhatsApp da equipe
    // com todos os dados preenchidos. O envio so e "concluido" porque o
    // WhatsApp e realmente aberto - nada e simulado.
    const url = buildWhatsAppUrl(
      interestFormWhatsAppMessage({
        name: values.name,
        phone: values.phone,
        email: values.email,
        unit: values.unit,
        message: values.message,
      }),
    );

    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) {
      // Popup bloqueado: navega na mesma aba.
      window.location.href = url;
    }

    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="rounded-card border border-olive/20 bg-olive/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-olive" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold text-ink">
          Abrimos o WhatsApp com a sua mensagem
        </h3>
        <p className="mt-2 text-sm text-ink-soft">
          Se a janela do WhatsApp nao abriu, fale com a gente diretamente em{" "}
          <a
            href={buildWhatsAppUrl(
              interestFormWhatsAppMessage({
                name: values.name,
                phone: values.phone,
                email: values.email,
                unit: values.unit,
                message: values.message,
              }),
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-olive underline"
          >
            {siteConfig.contact.whatsappLabel}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(initialValues);
            setErrors({});
            setStatus("idle");
          }}
          className="mt-4 text-sm font-semibold text-olive underline"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
            Nome <span className="text-terracotta">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(fieldClass, errors.name && "border-red-500 focus:ring-red-500/20")}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink">
            Telefone / WhatsApp <span className="text-terracotta">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="(00) 00000-0000"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={cn(fieldClass, errors.phone && "border-red-500 focus:ring-red-500/20")}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            E-mail <span className="text-ink-soft">(opcional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(fieldClass, errors.email && "border-red-500 focus:ring-red-500/20")}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="unit" className="mb-1.5 block text-sm font-medium text-ink">
            Unidade de interesse <span className="text-ink-soft">(opcional)</span>
          </label>
          <select
            id="unit"
            name="unit"
            value={values.unit}
            onChange={(e) => update("unit", e.target.value)}
            className={fieldClass}
          >
            <option>Sem preferencia</option>
            {studios.map((studio) => (
              <option key={studio.id} value={studio.name}>
                {studio.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
          Mensagem <span className="text-ink-soft">(opcional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          className={cn(fieldClass, "resize-y")}
          placeholder="Conte quando pretende se mudar, duvidas, etc."
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-ink-soft">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(e) => update("consent", e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 h-4 w-4 rounded border-line text-olive focus:ring-olive/30"
          />
          <span>
            Li e aceito a{" "}
            <a
              href={siteConfig.privacyPolicyUrl}
              className="font-medium text-olive underline"
            >
              politica de privacidade
            </a>{" "}
            e autorizo o contato sobre os studios.
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-1 text-xs text-red-600">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-pill bg-olive px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-olive-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? (
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        )}
        Quero saber mais
      </button>

      <p className="text-xs text-ink-soft">
        Ao enviar, abrimos o WhatsApp da Box Living com a sua mensagem pronta.
      </p>
    </form>
  );
}
