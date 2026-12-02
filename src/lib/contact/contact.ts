import { isIP } from 'node:net';

export const MAX_CONTACT_BYTES = 16_384;
export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  subject: string;
}
export class ContactInputError extends Error {}

export function parseContact(value: unknown): ContactMessage | null {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new ContactInputError('Invalid request.');
  const data = value as Record<string, unknown>;
  const field = (key: string, max: number, required = true) => {
    const value = data[key];
    if (!required && value === undefined) return '';
    if (typeof value !== 'string' || (required && !value.trim()) || value.length > max)
      throw new ContactInputError(`Please provide a valid ${key}.`);
    return value.trim();
  };
  const website = field('website', 200, false);
  if (website) return null; // Honeypot: acknowledge silently without sending mail.
  const name = field('name', 100),
    email = field('email', 254),
    message = field('message', 5000);
  const subject = field('subject', 200, false) || `Demo request from ${name}`;
  if (
    /[^\S\r\n]*[\r\n\x00-\x1f\x7f]/.test(name) ||
    /[\r\n\x00-\x1f\x7f]/.test(subject) ||
    /[\x00-\x1f\x7f]/.test(email) ||
    !/^[^\s<>@,;:"()\\]+@[^\s<>@,;:"()\\]+\.[^\s<>@,;:"()\\]+$/.test(email)
  ) {
    throw new ContactInputError('Please provide a valid name, email and subject.');
  }
  return { name, email, message, subject };
}

export function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!,
  );
}

/** Use the rightmost proxy-provided address; do not trust the client-controlled leftmost entry. */
export function contactClientKey(headers: Headers) {
  const address = headers.get('x-forwarded-for')?.split(',').at(-1)?.trim();
  return address && isIP(address) ? address : 'unknown';
}

export function createContactLimiter(now = Date.now) {
  const clients = new Map<string, { count: number; until: number }>();
  let globalCount = 0,
    globalUntil = 0;
  return (key: string) => {
    const time = now();
    for (const [id, entry] of clients) if (entry.until <= time) clients.delete(id);
    if (time >= globalUntil) {
      globalCount = 0;
      globalUntil = time + 3_600_000;
    }
    const client = clients.get(key) ?? { count: 0, until: time + 600_000 };
    if (client.count >= 5 || globalCount >= 30 || (!clients.has(key) && clients.size >= 1024)) {
      return Math.max(
        1,
        Math.ceil(((globalCount >= 30 ? globalUntil : client.until) - time) / 1000),
      );
    }
    client.count++;
    globalCount++;
    clients.set(key, client);
    return 0;
  };
}

export async function readContactBody(request: Request) {
  const length = request.headers.get('content-length');
  if (length && (!/^\d+$/.test(length) || Number(length) > MAX_CONTACT_BYTES))
    throw new ContactInputError('Your message is too large.');
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json'))
    throw new ContactInputError('Send your message as JSON.');
  const reader = request.body?.getReader();
  if (!reader) throw new ContactInputError('Invalid request.');
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_CONTACT_BYTES) {
        await reader.cancel();
        throw new ContactInputError('Your message is too large.');
      }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown;
  } catch (error) {
    if (error instanceof ContactInputError) throw error;
    throw new ContactInputError('Invalid JSON.');
  } finally {
    reader.releaseLock();
  }
}

export interface ContactDependencies {
  allow: ReturnType<typeof createContactLimiter>;
  send: (message: ContactMessage) => Promise<void>;
  logError?: () => void;
}
export function createContactHandler({ allow, send, logError }: ContactDependencies) {
  return async (request: Request) => {
    const reply = (message: string, status: number, headers?: HeadersInit) =>
      Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
    const retry = allow(contactClientKey(request.headers));
    if (retry)
      return reply(
        'Too many requests. Please try again later or email support@anasatech.com.',
        429,
        { 'Retry-After': String(retry) },
      );
    try {
      const origin = request.headers.get('origin');
      if (origin) {
        let originUrl: URL;
        try {
          originUrl = new URL(origin);
        } catch {
          throw new ContactInputError('Invalid request origin.');
        }
        const expectedHost =
          request.headers.get('x-forwarded-host')?.split(',').at(-1)?.trim() ||
          request.headers.get('host') ||
          new URL(request.url).host;
        if (originUrl.host !== expectedHost) return reply('Invalid request origin.', 403);
      }
      const message = parseContact(await readContactBody(request));
      if (!message) return reply('Message sent successfully', 200);
      await send(message);
      return reply('Message sent successfully', 200);
    } catch (error) {
      if (error instanceof ContactInputError) return reply(error.message, 400);
      logError?.(); // Do not log submitted personal data or SMTP credentials.
      return reply(
        'We could not send your message. Please try again or email support@anasatech.com.',
        503,
      );
    }
  };
}
