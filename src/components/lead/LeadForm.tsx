"use client";

import { useId, useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";
import { cn } from "@/lib/cn";
import { hasErrors, validateLead, type LeadErrors } from "@/lib/lead";
import type { SaleOption } from "@/lib/sales/present";

const COPY = {
  intro: {
    pt: "Deixe seu contato e a equipe envia a planta e as condições da unidade {code}.",
    es: "Deja tu contacto y el equipo te envía la planta y las condiciones de la unidad {code}.",
    en: "Leave your details and the team will send you the floor plan and terms for unit {code}.",
  },
  interest: { pt: "Tenho interesse em", es: "Me interesa", en: "I'm interested in" },
  whole: { pt: "Unidade inteira", es: "Unidad entera", en: "The whole unit" },
  share: { pt: "Uma cota", es: "Una fracción", en: "A share" },
  honeypot: { pt: "Deixe em branco", es: "Déjalo en blanco", en: "Leave blank" },
  name: { pt: "Nome", es: "Nombre", en: "Name" },
  phone: { pt: "Celular / WhatsApp", es: "Celular / WhatsApp", en: "Mobile / WhatsApp" },
  email: { pt: "E-mail", es: "Correo electrónico", en: "Email" },
  optional: { pt: "(opcional)", es: "(opcional)", en: "(optional)" },
  consentBefore: { pt: "Li e aceito a", es: "He leído y acepto la", en: "I have read and accept the" },
  privacyLink: { pt: "política de privacidade", es: "política de privacidad", en: "privacy policy" },
  consentAfter: {
    pt: "e autorizo o contato sobre os studios.",
    es: "y autorizo el contacto sobre los studios.",
    en: "and agree to be contacted about the studios.",
  },
  submit: { pt: "Receber planta e condições", es: "Recibir planta y condiciones", en: "Get the floor plan and terms" },
  doneTitle: { pt: "Recebemos seus dados", es: "Recibimos tus datos", en: "We received your details" },
  // {name} é trocado pelo nome do site.
  doneText: {
    pt: "A equipe da {name} vai entrar em contato.",
    es: "El equipo de {name} se pondrá en contacto contigo.",
    en: "The {name} team will get in touch with you.",
  },
  rateLimited: {
    pt: "Recebemos vários envios seguidos. Aguarde alguns minutos ou fale com a gente pelo WhatsApp.",
    es: "Recibimos varios envíos seguidos. Espera unos minutos o habla con nosotros por WhatsApp.",
    en: "We received several submissions in a row. Please wait a few minutes or chat with us on WhatsApp.",
  },
  unavailable: {
    pt: "Não foi possível salvar agora. Tente novamente em instantes.",
    es: "No fue posible guardar tus datos ahora. Inténtalo de nuevo en unos instantes.",
    en: "We couldn't save your details right now. Please try again in a moment.",
  },
  genericError: {
    pt: "Algo deu errado no envio. Tente novamente.",
    es: "Algo salió mal al enviar. Inténtalo de nuevo.",
    en: "Something went wrong while sending. Please try again.",
  },
  networkError: {
    pt: "Sem conexão. Verifique sua internet e tente de novo.",
    es: "Sin conexión. Revisa tu internet e inténtalo de nuevo.",
    en: "No connection. Check your internet and try again.",
  },
} satisfies Record<string, L10n>;

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-[#e9a46f] focus:outline-none focus:ring-2 focus:ring-[#e9a46f]/30";

type TextFieldProps = ComponentProps<"input"> & { id: string; label: ReactNode; error?: string };

function TextField({ id, label, error, ...inputProps }: TextFieldProps) {
  const errorId = `${id}-err`;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-cream">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(fieldClass, error && "border-red-400 focus:ring-red-400/30")}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-1 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

interface LeadFormProps {
  unitCode: string;
  /** Opções de compra da unidade (`purchaseOptions`); com inteira e cota, a pessoa escolhe. */
  options: SaleOption[];
}

/** Formulário de lead dentro do painel da unidade (fundo escuro). */
export function LeadForm({ unitCode, options }: LeadFormProps) {
  const { locale, t, href } = useLocale();
  const id = useId();
  const [status, setStatus] = useState<"form" | "loading" | "done">("form");
  const [errors, setErrors] = useState<LeadErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [option, setOption] = useState<SaleOption>(options[0]);
  const [values, setValues] = useState({ name: "", phone: "", email: "", consent: false, hp_url: "" });
  const choosable = options.filter((o): o is "whole" | "share" => o === "whole" || o === "share");

  function update<K extends keyof typeof values>(key: K, value: (typeof values)[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const nextErrors = validateLead(values, locale);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: "painel-unidade", unitCode, option }),
      });
      if (res.ok) {
        setStatus("done");
        return;
      }
      // O servidor responde 400 em portugues; as regras sao as mesmas, entao
      // a validacao local (no idioma atual) ja mostra o erro certo.
      const local = validateLead(values, locale);
      setStatus("form");
      if (res.status === 400 && hasErrors(local)) {
        setErrors(local);
        return;
      }
      setServerError(
        res.status === 429 ? t(COPY.rateLimited) : res.status === 503 ? t(COPY.unavailable) : t(COPY.genericError),
      );
    } catch {
      setStatus("form");
      setServerError(t(COPY.networkError));
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-xl bg-white/5 p-4 text-center">
        <CheckCircle2 className="mx-auto h-8 w-8 text-[#76d494]" aria-hidden="true" />
        <p className="mt-2 font-semibold">{t(COPY.doneTitle)}</p>
        <p className="mt-1 text-sm text-cream/75">{t(COPY.doneText).replace("{name}", siteConfig.name)}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3 rounded-xl bg-white/5 p-4">
      <p className="text-sm text-cream/80">{t(COPY.intro).replace("{code}", unitCode)}</p>

      {/* honeypot: invisivel para humanos, preenchido por bots */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}
      >
        <label htmlFor={`${id}-hp`}>{t(COPY.honeypot)}</label>
        <input
          id={`${id}-hp`}
          type="text"
          name="hp_url"
          tabIndex={-1}
          autoComplete="off"
          value={values.hp_url}
          onChange={(e) => update("hp_url", e.target.value)}
        />
      </div>

      {choosable.length > 1 && (
        <fieldset>
          <legend className="mb-1 text-sm font-medium">{t(COPY.interest)}</legend>
          <div className="flex flex-wrap gap-2">
            {choosable.map((o) => (
              <label
                key={o}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#e9a46f]",
                  option === o ? "border-[#e9a46f] bg-[#e9a46f] text-[#1a231b]" : "border-cream/30 text-cream hover:bg-white/10",
                )}
              >
                <input
                  type="radio"
                  name={`${id}-option`}
                  value={o}
                  checked={option === o}
                  onChange={() => setOption(o)}
                  className="sr-only"
                />
                {t(o === "whole" ? COPY.whole : COPY.share)}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <TextField
        id={`${id}-name`}
        name="name"
        type="text"
        autoComplete="name"
        label={<>{t(COPY.name)} <span className="text-[#e9a46f]">*</span></>}
        error={errors.name}
        value={values.name}
        onChange={(e) => update("name", e.target.value)}
      />
      <TextField
        id={`${id}-phone`}
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="(00) 00000-0000"
        label={<>{t(COPY.phone)} <span className="text-[#e9a46f]">*</span></>}
        error={errors.phone}
        value={values.phone}
        onChange={(e) => update("phone", e.target.value)}
      />
      <TextField
        id={`${id}-email`}
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        label={<>{t(COPY.email)} <span className="text-cream/60">{t(COPY.optional)}</span></>}
        error={errors.email}
        value={values.email}
        onChange={(e) => update("email", e.target.value)}
      />

      <label className="flex items-start gap-2.5 text-xs text-cream/75">
        <input
          type="checkbox"
          name="consent"
          checked={values.consent}
          onChange={(e) => update("consent", e.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? `${id}-consent-err` : undefined}
          className="mt-0.5 h-4 w-4 rounded border-white/30 accent-[#e9a46f]"
        />
        <span>
          {t(COPY.consentBefore)}{" "}
          <a
            href={href(siteConfig.privacyPolicyUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#e9a46f] underline underline-offset-2"
          >
            {t(COPY.privacyLink)}
          </a>{" "}
          {t(COPY.consentAfter)}
        </span>
      </label>
      {errors.consent && (
        <p id={`${id}-consent-err`} className="text-xs text-red-300">
          {errors.consent}
        </p>
      )}

      {serverError && (
        <p role="alert" className="text-xs text-red-300">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-[#1a231b] transition-colors hover:bg-white disabled:opacity-60"
      >
        {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {t(COPY.submit)}
      </button>
    </form>
  );
}
