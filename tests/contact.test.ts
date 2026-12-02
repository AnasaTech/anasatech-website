import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseContact,
  escapeHtml,
  createContactLimiter,
  createContactHandler,
  contactClientKey,
  MAX_CONTACT_BYTES,
} from '../src/lib/contact/contact';
import { contactEmail, mailConfig } from '../src/lib/contact/mail';

const valid = {
  name: 'Afua Ama',
  email: 'afua@example.com',
  message: 'Please show me Luxe HR.',
  subject: 'Demo request',
  website: '',
};
const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request('https://www.anasatech.com/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });
const handler = (send: (value: unknown) => Promise<void> = async () => {}) =>
  createContactHandler({ allow: createContactLimiter(), send });

test('validates and trims contact fields, retaining normal Unicode names and multiline messages', () => {
  assert.deepEqual(
    parseContact({ ...valid, name: '  Abena Agyemang  ', message: 'Line one\nLine two' }),
    {
      name: 'Abena Agyemang',
      email: valid.email,
      message: 'Line one\nLine two',
      subject: valid.subject,
    },
  );
  assert.equal(
    parseContact({ ...valid, subject: undefined })?.subject,
    'Demo request from Afua Ama',
  );
});
for (const [name, patch] of [
  ['empty name', { name: '  ' }],
  ['object name', { name: {} }],
  ['long name', { name: 'a'.repeat(101) }],
  ['missing message', { message: undefined }],
  ['long message', { message: 'a'.repeat(5001) }],
  ['invalid email', { email: 'invalid' }],
  ['header injection', { email: 'valid@example.com\r\nBcc: victim@example.com' }],
  ['subject header injection', { subject: 'Demo\nBcc: victim@example.com' }],
  ['name header injection', { name: 'Hi\nThere' }],
  ['null byte email', { email: 'bad\0@example.com' }],
  ['long subject', { subject: 'x'.repeat(201) }],
] as const)
  test(`rejects ${name} before sending mail`, async () => {
    let calls = 0;
    const response = await handler(async () => {
      calls++;
    })(request({ ...valid, ...patch }));
    assert.equal(response.status, 400);
    assert.equal(calls, 0);
  });
test('rejects non-object JSON and malformed bodies with 400', async () => {
  for (const body of [null, [], 'text', {}])
    assert.equal((await handler()(request(body))).status, 400);
  assert.equal(
    (
      await handler()(
        new Request('https://www.anasatech.com/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: '{',
        }),
      )
    ).status,
    400,
  );
});
test('accepts honeypots silently but sends no message', async () => {
  let sent = false;
  const response = await handler(async () => {
    sent = true;
  })(request({ ...valid, website: 'bot.example' }));
  assert.equal(response.status, 200);
  assert.equal(sent, false);
});
test('bounds request size independently of Content-Length', async () => {
  let calls = 0;
  const send = async () => {
    calls++;
  };
  const oversized = { ...valid, message: 'x'.repeat(MAX_CONTACT_BYTES) };
  assert.equal((await handler(send)(request(oversized))).status, 400);
  assert.equal(
    (await handler(send)(request(valid, { 'Content-Length': String(MAX_CONTACT_BYTES + 1) })))
      .status,
    400,
  );
  assert.equal((await handler(send)(request(valid, { 'Content-Type': 'text/plain' }))).status, 400);
  assert.equal(calls, 0);
});
test('blocks cross-origin requests while allowing the same origin', async () => {
  let calls = 0;
  const send = async () => {
    calls++;
  };
  assert.equal(
    (await handler(send)(request(valid, { Origin: 'https://elsewhere.example' }))).status,
    403,
  );
  assert.equal((await handler(send)(request(valid, { Origin: 'null' }))).status, 400);
  assert.equal(
    (await handler(send)(request(valid, { Origin: 'https://www.anasatech.com' }))).status,
    200,
  );
  assert.equal(calls, 1);
});
test('returns a retry interval after five attempts and resets expired windows', async () => {
  let time = 1000,
    sent = 0;
  const allow = createContactLimiter(() => time);
  const send = async () => {
    sent++;
  };
  const route = createContactHandler({ allow, send });
  for (let i = 0; i < 5; i++) assert.equal((await route(request(valid))).status, 200);
  const limited = await route(request(valid));
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('Retry-After'), '600');
  assert.equal(sent, 5);
  time += 600_001;
  assert.equal((await route(request(valid))).status, 200);
});
test('also bounds total send volume across different addresses', () => {
  const allow = createContactLimiter(() => 1000);
  for (let i = 0; i < 30; i++) assert.equal(allow(`address-${i}`), 0);
  assert.equal(allow('another-address'), 3600);
});
test('uses the rightmost proxy address and a shared conservative bucket for unknown clients', () => {
  assert.equal(
    contactClientKey(new Headers({ 'x-forwarded-for': 'fake, 203.0.113.6' })),
    '203.0.113.6',
  );
  assert.equal(contactClientKey(new Headers({ 'x-forwarded-for': 'arbitrary' })), 'unknown');
});
test('mail uses the authenticated sender, escapes HTML, and offers a plain-text body', () => {
  const input = {
    ...valid,
    name: '<img src=x>',
    message: '<script>alert("hi")</script> & details',
    subject: '<b>Demo</b>',
  };
  const mail = contactEmail(input, { MAIL_USER: 'support@example.com', MAIL_PASSWORD: 'test' });
  assert.deepEqual(mail.from, { name: 'Luxe AI website', address: 'support@example.com' });
  assert.equal(mail.replyTo.address, valid.email);
  assert.ok(mail.html.includes('&lt;script&gt;'));
  assert.ok(!mail.html.includes('<script>'));
  assert.ok(mail.text.includes(input.message));
  assert.equal(escapeHtml(`&<>"'`), '&amp;&lt;&gt;&quot;&#39;');
});
test('configuration supports SMTP hosts and authenticated senders without embedding credentials in errors', () => {
  const config = mailConfig({
    MAIL_USER: 'user@example.com',
    MAIL_PASSWORD: 'secret',
    SMTP_HOST: 'smtp.example.com',
    SMTP_PORT: '465',
  });
  assert.equal(config.auth.user, 'user@example.com');
  assert.equal(config.host, 'smtp.example.com');
  assert.equal(config.secure, true);
  assert.throws(() => mailConfig({}), /incomplete/);
  assert.throws(
    () => mailConfig({ MAIL_USER: 'x', MAIL_PASSWORD: 'y', SMTP_PORT: 'NaN' }),
    /incomplete/,
  );
});
test('SMTP failure returns 503 without claiming delivery or exposing provider errors', async () => {
  const response = await handler(async () => {
    throw new Error('private SMTP detail');
  })(request(valid));
  assert.equal(response.status, 503);
  assert.ok(!(await response.text()).includes('private SMTP'));
});

test('accepts same-origin browser requests behind a reverse proxy', async () => {
  let calls = 0;
  const route = handler(async () => {
    calls++;
  });
  const response = await route(
    new Request('http://127.0.0.1:3000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://www.anasatech.com',
        Host: 'www.anasatech.com',
      },
      body: JSON.stringify(valid),
    }),
  );
  assert.equal(response.status, 200);
  assert.equal(calls, 1);
});
