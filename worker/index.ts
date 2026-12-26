// Gives out the contact address, but only to a visitor who has passed Cloudflare Turnstile.
// The address and both keys are secrets in the Cloudflare dashboard, never in this repository.
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_EMAIL?: string;
}

// The headers in public/_headers only cover files, so these answers bring their own
const answer = (status: number, body: object, more: Record<string, string> = {}): Response =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex', ...more } });

// A pass counts once, for this site and this button. Anything unexpected counts as a no.
async function passed(token: unknown, request: Request, secret: string): Promise<boolean> {
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  const body = new URLSearchParams({ secret, response: token });
  const from = request.headers.get('CF-Connecting-IP');
  if (from) body.set('remoteip', from);
  const reply = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, signal: AbortSignal.timeout(8000) });
  const result = (await reply.json()) as { success?: boolean; action?: string; hostname?: string };
  return result.success === true && result.action === 'email' && result.hostname === new URL(request.url).hostname;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname !== '/api/email') return env.ASSETS.fetch(request);
    const { TURNSTILE_SITE_KEY: key, TURNSTILE_SECRET_KEY: secret, CONTACT_EMAIL: email } = env;
    if (!key || !secret || !email) return answer(503, { error: 'not set up' });
    // The site key is public. Sending it from here means no key has to be written into the page.
    if (request.method === 'GET') return answer(200, { key });
    if (request.method !== 'POST') return answer(405, { error: 'not allowed' }, { Allow: 'GET, POST' });
    try {
      const { token } = (await request.json()) as { token?: unknown };
      return (await passed(token, request, secret)) ? answer(200, { email }) : answer(403, { error: 'not passed' });
    } catch {
      return answer(403, { error: 'not passed' });
    }
  },
};
