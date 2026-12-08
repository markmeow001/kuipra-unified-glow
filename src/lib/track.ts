// Vercel Web Analytics custom events. BlogLayout and public/index.html define
// the window.va queue before /_vercel/insights/script.js loads, so calls made
// before the script finishes loading are still sent.
//
// Only send non-personal values: never names, emails or message text.

type VaEvent = { name: string; data?: Record<string, string> };
type Va = (command: 'event', event: VaEvent) => void;

// Vercel caps custom-event property values at 255 characters.
const MAX_VALUE_LENGTH = 255;

export const FORM_SUBMIT_EVENT = 'Form Submit';

/** Record a successful form submission: which form, and its hidden service tag. */
export function trackFormSubmit(form: string, service: FormDataEntryValue | null): void {
  const va = (window as Window & { va?: Va }).va;
  if (typeof va !== 'function') return;
  const tag = typeof service === 'string' && service ? service : 'none';
  va('event', {
    name: FORM_SUBMIT_EVENT,
    data: { form, service: tag.slice(0, MAX_VALUE_LENGTH) },
  });
}
