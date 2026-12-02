import type { APIRoute } from 'astro';
import { BEEHIIV_API_KEY, BEEHIIV_PUBLICATION_ID } from 'astro:env/server';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const POST: APIRoute = async ({ request }) => {
  const apiKey = BEEHIIV_API_KEY;
  const publicationId = BEEHIIV_PUBLICATION_ID;
  if (!apiKey || !publicationId) {
    console.error('subscribe: BEEHIIV_API_KEY or BEEHIIV_PUBLICATION_ID is not set');
    return json(500, { error: 'Signup is not configured.' });
  }

  let email = '';
  try {
    const body = await request.json();
    email = String(body?.email ?? '').trim().toLowerCase();
  } catch {
    return json(400, { error: 'Invalid request.' });
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return json(400, { error: 'Please enter a valid email address.' });
  }

  const res = await fetch(`https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      reactivate_existing: false,
      send_welcome_email: true,
      utm_source: 'natekennedy.com',
      utm_medium: 'website',
      referring_site: request.headers.get('referer') ?? 'https://natekennedy.com',
    }),
  });

  if (!res.ok) {
    console.error('subscribe: beehiiv responded', res.status, await res.text().catch(() => ''));
    return json(502, { error: 'Something went wrong. Please try again.' });
  }
  return json(200, { ok: true });
};
