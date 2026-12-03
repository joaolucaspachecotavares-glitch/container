"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type FormEvent,
  type ReactNode,
} from "react";
import { X, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";
import { trapFocus } from "@/lib/focus-trap";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";
import { validateLead, hasErrors, type LeadErrors } from "@/lib/lead";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const STORAGE_KEY = "bls_lead_v1";
const OPEN_DELAY_MS = 1000;

const COPY = {
  close: { pt: "Fechar", es: "Cerrar", en: "Close" },
  doneTitle: {
    pt: "Recebemos seus dados",
    es: "Recibimos tus datos",
    en: "We received your details",
  },
  // {name} é trocado pelo nome do site.
  doneText: {
    pt: "A equipe da {name} vai entrar em contato. Se quiser adiantar, fale com a gente agora no WhatsApp.",
    es: "El equipo de {name} se pondrá en contacto contigo. Si quieres adelantar, habla con nosotros ahora por WhatsApp.",
    en: "The {name} team will get in touch with you. If you want to speed things up, chat with us now on WhatsApp.",
  },
  talkWhatsApp: {
    pt: "Falar no WhatsApp",
    es: "Hablar por WhatsApp",
    en: "Chat on WhatsApp",
  },
  seePage: { pt: "Ver a página", es: "Ver la página", en: "View the page" },
  title: {
    pt: "Vamos te mostrar os studios",
    es: "Te mostramos los studios",
    en: "Let us show you the studios",
  },
  // {name} é trocado pelo nome do site.
  intro: {
    pt: "Deixe seu contato e a gente te envia disponibilidade, valores e o tour completo da {name}.",
    es: "Deja tu contacto y te enviamos disponibilidad, valores y el tour completo de {name}.",
    en: "Leave your details and we'll send you availability, prices and the full tour of {name}.",
  },
  company: { pt: "Empresa", es: "Empresa", en: "Company" },
  name: { pt: "Nome", es: "Nombre", en: "Name" },
  phone: {
    pt: "Celular / WhatsApp",
    es: "Celular / WhatsApp",
    en: "Mobile / WhatsApp",
  },
  email: { pt: "E-mail", es: "Correo electrónico", en: "Email" },
  optional: { pt: "(opcional)", es: "(opcional)", en: "(optional)" },
  consentBefore: {
    pt: "Li e aceito a",
    es: "He leído y acepto la",
    en: "I have read and accept the",
  },
  privacyLink: {
    pt: "política de privacidade",
    es: "política de privacidad",
    en: "privacy policy",
  },
  consentAfter: {
    pt: "e autorizo o contato sobre os studios.",
    es: "y autorizo el contacto sobre los studios.",
    en: "and agree to be contacted about the studios.",
  },
  submit: {
    pt: "Quero ver os studios",
    es: "Quiero ver los studios",
    en: "I want to see the studios",
  },
  notNow: { pt: "Agora não", es: "Ahora no", en: "Not now" },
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

type Stored = "done" | "dismissed";

function readFlag(): Stored | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "done" || v === "dismissed" ? v : null;
  } catch {
    return null;
  }
}

function writeFlag(value: Stored) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* modo privado / storage bloqueado: sem persistencia, tudo bem */
  }
}

const fieldClass =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20";

type TextFieldProps = ComponentProps<"input"> & {
  id: string;
  label: ReactNode;
  error?: string;
};

function TextField({ id, label, error, ...inputProps }: TextFieldProps) {
  const errorId = `${id}-err`;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(fieldClass, error && "border-red-500 focus:ring-red-500/20")}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function LeadGateModal() {
  const { locale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"form" | "loading" | "done">("form");
  const [errors, setErrors] = useState<LeadErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    consent: false,
    company: "", // honeypot
  });

  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  // Decide se abre (apenas na primeira visita).
  useEffect(() => {
    if (readFlag() !== null) return;
    const timer = window.setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const close = useCallback(
    (reason: Stored) => {
      writeFlag(reason);
      setOpen(false);
    },
    [],
  );

  // Foco, trap, scroll-lock e Esc enquanto aberto.
  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstFieldRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close("dismissed");
        return;
      }
      if (event.key === "Tab") trapFocus(event, dialogRef.current);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = bodyOverflow;
      previouslyFocused.current?.focus();
    };
  }, [open, close]);

  if (!open) return null;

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
        body: JSON.stringify({ ...values, source: "modal-entrada" }),
      });

      if (res.ok) {
        writeFlag("done");
        setStatus("done");
        return;
      }

      const data = (await res.json().catch(() => null)) as
        | { errors?: LeadErrors; error?: string }
        | null;

      if (res.status === 400 && data?.errors) {
        // O servidor responde com mensagens em portugues. As regras sao as
        // mesmas, entao refazemos a validacao no idioma atual.
        const local = validateLead(values, locale);
        if (hasErrors(local)) {
          setErrors(local);
          setStatus("form");
          return;
        }
      }

      setStatus("form");
      setServerError(
        res.status === 429
          ? t(COPY.rateLimited)
          : res.status === 503
            ? t(COPY.unavailable)
            : t(COPY.genericError),
      );
    } catch {
      setStatus("form");
      setServerError(t(COPY.networkError));
    }
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center overflow-y-auto overscroll-contain bg-ink/60 backdrop-blur-sm animate-fade-in sm:items-center sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close("dismissed");
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-modal-title"
        aria-describedby="lead-modal-desc"
        className="relative w-full min-w-0 rounded-t-2xl border border-line bg-surface p-6 shadow-soft-lg sm:max-w-md sm:rounded-card sm:p-8"
      >
        <button
          type="button"
          onClick={() => close("dismissed")}
          aria-label={t(COPY.close)}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
        >
          <X className="h-5 w-5" />
        </button>

        {status === "done" ? (
          <div className="py-2 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-olive" aria-hidden="true" />
            <h2 id="lead-modal-title" className="mt-3 text-xl font-semibold text-ink">
              {t(COPY.doneTitle)}
            </h2>
            <p id="lead-modal-desc" className="mt-2 text-sm text-ink-soft">
              {t(COPY.doneText).replace("{name}", siteConfig.name)}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a
                href={buildWhatsAppUrl(t(defaultWhatsAppMessage))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-pill bg-olive px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-olive-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t(COPY.talkWhatsApp)}
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-ink-soft underline underline-offset-4 hover:text-ink"
              >
                {t(COPY.seePage)}
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 id="lead-modal-title" className="pr-8 text-xl font-semibold text-ink">
              {t(COPY.title)}
            </h2>
            <p id="lead-modal-desc" className="mt-2 text-sm text-ink-soft">
              {t(COPY.intro).replace("{name}", siteConfig.name)}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
              {/* honeypot: invisivel para humanos, preenchido por bots */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  width: 1,
                  height: 1,
                  overflow: "hidden",
                  clip: "rect(0 0 0 0)",
                  whiteSpace: "nowrap",
                }}
              >
                <label htmlFor="lead-company">{t(COPY.company)}</label>
                <input
                  id="lead-company"
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.company}
                  onChange={(e) => update("company", e.target.value)}
                />
              </div>

              <TextField
                ref={firstFieldRef}
                id="lead-name"
                name="name"
                type="text"
                autoComplete="name"
                label={<>{t(COPY.name)} <span className="text-terracotta">*</span></>}
                error={errors.name}
                value={values.name}
                onChange={(e) => update("name", e.target.value)}
              />

              <TextField
                id="lead-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="(00) 00000-0000"
                label={<>{t(COPY.phone)} <span className="text-terracotta">*</span></>}
                error={errors.phone}
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
              />

              <TextField
                id="lead-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                label={
                  <>
                    {t(COPY.email)} <span className="text-ink-soft">{t(COPY.optional)}</span>
                  </>
                }
                error={errors.email}
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
              />

              <label className="flex items-start gap-2.5 text-xs text-ink-soft">
                <input
                  type="checkbox"
                  name="consent"
                  checked={values.consent}
                  onChange={(e) => update("consent", e.target.checked)}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? "lead-consent-err" : undefined}
                  className="mt-0.5 h-4 w-4 rounded border-line text-olive focus:ring-olive/30"
                />
                <span>
                  {t(COPY.consentBefore)}{" "}
                  <a
                    href={siteConfig.privacyPolicyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-olive underline underline-offset-2"
                  >
                    {t(COPY.privacyLink)}
                  </a>{" "}
                  {t(COPY.consentAfter)}
                </span>
              </label>
              {errors.consent && (
                <p id="lead-consent-err" className="text-xs text-red-600">
                  {errors.consent}
                </p>
              )}

              {serverError && (
                <p role="alert" className="text-xs text-red-600">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-pill bg-olive px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-olive-dark disabled:opacity-60"
              >
                {status === "loading" && (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                )}
                {t(COPY.submit)}
              </button>

              <button
                type="button"
                onClick={() => close("dismissed")}
                className="block w-full text-center text-xs font-medium text-ink-soft underline underline-offset-4 hover:text-ink"
              >
                {t(COPY.notNow)}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
