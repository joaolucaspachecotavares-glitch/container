"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { X, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";
import { validateLead, hasErrors, type LeadErrors } from "@/lib/lead";

const STORAGE_KEY = "bls_lead_v1";
const OPEN_DELAY_MS = 1000;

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

export function LeadGateModal() {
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
      if (event.key !== "Tab") return;
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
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

    const nextErrors = validateLead(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          email: values.email,
          consent: values.consent,
          company: values.company,
          source: "modal-entrada",
        }),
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
        setErrors(data.errors);
        setStatus("form");
        return;
      }

      setStatus("form");
      setServerError(
        res.status === 503
          ? "Não foi possível salvar agora. Tente novamente em instantes."
          : "Algo deu errado no envio. Tente novamente.",
      );
    } catch {
      setStatus("form");
      setServerError("Sem conexao. Verifique sua internet e tente de novo.");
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
          aria-label="Fechar"
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
        >
          <X className="h-5 w-5" />
        </button>

        {status === "done" ? (
          <div className="py-2 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-olive" aria-hidden="true" />
            <h2 id="lead-modal-title" className="mt-3 text-xl font-semibold text-ink">
              Recebemos seus dados
            </h2>
            <p id="lead-modal-desc" className="mt-2 text-sm text-ink-soft">
              A equipe da {siteConfig.name} vai entrar em contato. Se quiser
              adiantar, fale com a gente agora no WhatsApp.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a
                href={buildWhatsAppUrl(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-pill bg-olive px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-olive-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Falar no WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-ink-soft underline underline-offset-4 hover:text-ink"
              >
                Ver a página
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 id="lead-modal-title" className="pr-8 text-xl font-semibold text-ink">
              Vamos te mostrar os studios
            </h2>
            <p id="lead-modal-desc" className="mt-2 text-sm text-ink-soft">
              Deixe seu contato e a gente te envia disponibilidade, valores e o
              tour completo da {siteConfig.name}.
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
                <label htmlFor="lead-company">Empresa</label>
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

              <div>
                <label htmlFor="lead-name" className="mb-1 block text-sm font-medium text-ink">
                  Nome <span className="text-terracotta">*</span>
                </label>
                <input
                  ref={firstFieldRef}
                  id="lead-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "lead-name-err" : undefined}
                  className={cn(fieldClass, errors.name && "border-red-500 focus:ring-red-500/20")}
                />
                {errors.name && (
                  <p id="lead-name-err" className="mt-1 text-xs text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lead-phone" className="mb-1 block text-sm font-medium text-ink">
                  Celular / WhatsApp <span className="text-terracotta">*</span>
                </label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="(00) 00000-0000"
                  value={values.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "lead-phone-err" : undefined}
                  className={cn(fieldClass, errors.phone && "border-red-500 focus:ring-red-500/20")}
                />
                {errors.phone && (
                  <p id="lead-phone-err" className="mt-1 text-xs text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lead-email" className="mb-1 block text-sm font-medium text-ink">
                  E-mail <span className="text-ink-soft">(opcional)</span>
                </label>
                <input
                  id="lead-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "lead-email-err" : undefined}
                  className={cn(fieldClass, errors.email && "border-red-500 focus:ring-red-500/20")}
                />
                {errors.email && (
                  <p id="lead-email-err" className="mt-1 text-xs text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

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
                  Li e aceito a{" "}
                  <a
                    href={siteConfig.privacyPolicyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-olive underline underline-offset-2"
                  >
                    política de privacidade
                  </a>{" "}
                  e autorizo o contato sobre os studios.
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
                Quero ver os studios
              </button>

              <button
                type="button"
                onClick={() => close("dismissed")}
                className="block w-full text-center text-xs font-medium text-ink-soft underline underline-offset-4 hover:text-ink"
              >
                Agora não
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
