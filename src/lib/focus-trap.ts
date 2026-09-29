const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Mantem o foco do Tab dentro de `container` (dialogs modais).
 * Chame no keydown quando `event.key === "Tab"`.
 */
export function trapFocus(event: KeyboardEvent, container: HTMLElement | null): void {
  const focusables = container?.querySelectorAll<HTMLElement>(FOCUSABLE);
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
}
