import nodemailer from 'nodemailer';
import type { ContactMessage } from './contact';
import { escapeHtml } from './contact';

export function mailConfig(env: Record<string, string | undefined> = process.env) {
  const user = env.MAIL_USER?.trim(),
    password = env.MAIL_PASSWORD;
  const port = Number(env.SMTP_PORT || 587);
  if (!user || !password || !Number.isInteger(port) || port < 1 || port > 65535)
    throw new Error('Mail configuration is incomplete');
  const secure = env.SMTP_SECURE ? env.SMTP_SECURE === 'true' : port === 465;
  return {
    host: env.SMTP_HOST?.trim() || 'smtp.gmail.com',
    port,
    secure,
    requireTLS: !secure,
    auth: { user, pass: password },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  };
}

export function contactEmail(
  message: ContactMessage,
  env: Record<string, string | undefined> = process.env,
) {
  const name = escapeHtml(message.name),
    email = escapeHtml(message.email);
  return {
    from: { name: 'Luxe AI website', address: env.MAIL_USER!.trim() },
    to: env.CONTACT_TO?.trim() || env.MAIL_USER!.trim(),
    replyTo: { name: message.name, address: message.email },
    subject: `[Luxe AI demo] ${message.subject}`,
    text: `${message.subject}\n\nName: ${message.name}\nEmail: ${message.email}\n\n${message.message}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:32px;color:#171717"><p style="color:#2563eb;font-size:20px;font-weight:bold">ANASATECH · Luxe AI</p><h1 style="font-size:24px">New demo request</h1><h2 style="font-size:18px">${escapeHtml(message.subject)}</h2><p><strong>From:</strong> ${name}<br><strong>Email:</strong> ${email}</p><div style="white-space:pre-wrap;overflow-wrap:anywhere;border-top:1px solid #ddd;padding-top:20px">${escapeHtml(message.message)}</div><p style="font-size:12px;color:#666;margin-top:32px">Sent from the Luxe AI website · Accra, Ghana</p></div>`,
  };
}

export async function sendContactMail(message: ContactMessage) {
  const transport = nodemailer.createTransport(mailConfig());
  try {
    const info = await transport.sendMail(contactEmail(message));
    if (!info.accepted?.length || info.rejected?.length) throw new Error('Mail was not accepted');
  } finally {
    transport.close();
  }
}
