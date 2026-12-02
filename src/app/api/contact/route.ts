import { createContactHandler, createContactLimiter } from '@/lib/contact/contact';
import { sendContactMail } from '@/lib/contact/mail';

export const runtime = 'nodejs';
export const POST = createContactHandler({
  allow: createContactLimiter(),
  send: sendContactMail,
  logError: () => console.error('Website contact delivery failed'),
});
