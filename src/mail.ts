// The address isn't in the page or in any script. A press on the button starts a Cloudflare
// Turnstile check, and worker/index.ts sends the address back once that has passed. Nothing
// is loaded from Cloudflare's check before the press.
interface Turnstile {
  render(place: HTMLElement, options: Record<string, unknown>): string;
  remove(widget: string): void;
}

const API = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const LATER = 'The check didn’t load. Try again, or message me on LinkedIn.';

let loading: Promise<Turnstile> | undefined;
const load = () =>
  (loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = API;
    script.onload = () => resolve((window as unknown as { turnstile: Turnstile }).turnstile);
    script.onerror = () => {
      script.remove();
      loading = undefined; // The next press tries again
      reject(new Error(LATER));
    };
    document.head.append(script);
  }));

async function ask<T>(token?: string): Promise<T> {
  const reply = await fetch('/api/email', token ? { method: 'POST', body: JSON.stringify({ token }) } : undefined).catch(() => null);
  // Without the Worker, as in local development, the answer is a page and not data
  if (reply?.ok) return reply.json().catch(() => Promise.reject(new Error(LATER)));
  if (reply?.status === 403) throw new Error('That check didn’t pass. Press the button to try again.');
  throw new Error(reply?.status === 503 ? 'My email isn’t available right now. You can message me on LinkedIn.' : LATER);
}

export function startMail(): void {
  const button = document.querySelector<HTMLButtonElement>('#mail');
  const say = document.querySelector<HTMLElement>('#mail-say');
  const place = document.querySelector<HTMLElement>('#mail-check');
  if (!button || !say || !place) return;
  const busy = () => button.getAttribute('aria-disabled') === 'true';

  button.addEventListener('click', async () => {
    if (busy()) return;
    button.setAttribute('aria-disabled', 'true');
    say.textContent = 'Loading a quick check…';
    let turnstile: Turnstile | undefined;
    let widget: string | undefined;
    let trouble = '';
    try {
      const [{ key }, api] = await Promise.all([ask<{ key: string }>(), load()]);
      turnstile = api;
      say.textContent = '';
      const token = await new Promise<string>((resolve, reject) => {
        const fail = () => {
          reject(new Error(LATER));
          return true; // Tells Turnstile that the page deals with it
        };
        widget = api.render(place, {
          sitekey: key,
          action: 'email',
          theme: document.documentElement.dataset.theme ?? 'auto',
          size: place.parentElement!.parentElement!.clientWidth < 300 ? 'compact' : 'normal',
          retry: 'never',
          callback: resolve,
          'error-callback': fail,
          'unsupported-callback': fail,
        });
        place.scrollIntoView({ block: 'nearest' });
      });
      reveal((await ask<{ email: string }>(token)).email);
    } catch (error) {
      trouble = error instanceof Error ? error.message : LATER;
    }
    if (widget) turnstile?.remove(widget);
    say.textContent = trouble;
    button.removeAttribute('aria-disabled');
  });

  function reveal(address: string): void {
    const link = document.createElement('a');
    link.className = 'btn big side address';
    link.href = `mailto:${address}`;
    link.textContent = address;
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'btn big side';
    copy.textContent = 'Copy';
    copy.addEventListener('click', () =>
      navigator.clipboard.writeText(address).then(
        () => (say!.textContent = 'Copied.'),
        () => (say!.textContent = 'Copying is blocked here. Select the address instead.'),
      ),
    );
    button!.replaceWith(link, copy);
    link.focus();
  }
}
