'use client';

import { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [error, setError] = useState('');
  const busy = useRef(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const fadeUp = {
    initial: false as const,
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    ...(shouldReduceMotion ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } } : {}),
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setStatus('loading');
    setError('');

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const business = formData.get('business') as string;
    const message = formData.get('message') as string;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        signal: AbortSignal.timeout(45000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          website: formData.get('website'),
          subject: `Demo request from ${business || name}`,
          message: business ? `Business: ${business}\n\n${message}` : message,
        }),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || 'We could not send your message. Please try again.');
      }
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setError(
        error instanceof TypeError ||
          (error instanceof Error && ['TimeoutError', 'AbortError'].includes(error.name))
          ? 'We could not confirm delivery. Check your connection, or email support@anasatech.com.'
          : error instanceof Error
            ? error.message
            : 'We could not send your message. Please try again.',
      );
    } finally {
      busy.current = false;
    }
  };

  return (
    <section
      id="cta"
      className="scroll-mt-24 py-10 md:py-14 lg:py-16 px-4 sm:px-6 md:px-8 bg-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left - text */}
          <motion.div
            className="lg:w-1/2"
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            {...fadeUp}
          >
            <h2 className="text-2xl sm:text-3xl md:text-[36px] text-black leading-[1.2] font-normal text-center md:text-left">
              Your next step can be a simple conversation.
            </h2>
            <p className="mt-4 text-base md:text-lg text-neutral-500 leading-relaxed max-w-md">
              Tell us what you run: one shop, several branches or different companies. We&apos;ll
              walk you through how Luxe could fit your working day, and answer your questions about
              getting started. No commitment, no pressure.
            </p>
            <div className="mt-10 flex justify-center md:justify-start">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <a
                  href="mailto:support@anasatech.com"
                  className="text-sm text-neutral-600 underline-offset-4 hover:underline"
                >
                  support@anasatech.com
                </a>
              </div>
            </div>

            {/* Trust signals - compact on mobile */}
            <div className="mt-6 pt-6 border-t border-neutral-100">
              <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center md:justify-start">
                <span className="text-xs text-neutral-700 font-medium flex items-center gap-1">
                  <svg
                    className="w-3 h-3 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  24h response
                </span>
                <span className="text-xs text-neutral-700 font-medium flex items-center gap-1">
                  <svg
                    className="w-3 h-3 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Free demo
                </span>
                <span className="text-xs text-neutral-700 font-medium flex items-center gap-1">
                  <svg
                    className="w-3 h-3 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  No commitment
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right - form */}
          <motion.div
            className="lg:w-1/2"
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            {...fadeUp}
          >
            <noscript>
              <style>{'[data-contact-form] { display: none; }'}</style>
              <p className="rounded-2xl border border-neutral-200 p-6 text-neutral-700">
                To request a demo without JavaScript, email{' '}
                <a href="mailto:support@anasatech.com" className="underline">
                  support@anasatech.com
                </a>
                .
              </p>
            </noscript>
            {status === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#f3f3f3] rounded-2xl p-8 md:p-10 flex flex-col items-center justify-center min-h-[400px] text-center"
              >
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-black mb-2">Demo request received!</h3>
                <p className="text-sm text-neutral-500">
                  We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                method="post"
                action="/api/contact"
                data-contact-form
                aria-busy={status === 'loading'}
                onSubmit={handleSubmit}
                className="bg-[#f3f3f3] rounded-2xl p-6 sm:p-8 md:p-10 space-y-5"
              >
                <div
                  aria-hidden="true"
                  className="absolute -left-[10000px] h-px w-px overflow-hidden"
                >
                  <label htmlFor="website">Leave this field empty</label>
                  <input
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    maxLength={200}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="text-xs font-medium text-neutral-600 mb-1.5 block"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      maxLength={100}
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-neutral-200 text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="text-xs font-medium text-neutral-600 mb-1.5 block"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      autoComplete="email"
                      maxLength={254}
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-neutral-200 text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="business"
                    className="text-xs font-medium text-neutral-600 mb-1.5 block"
                  >
                    Business name
                  </label>
                  <input
                    id="business"
                    name="business"
                    autoComplete="organization"
                    maxLength={150}
                    type="text"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-neutral-200 text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Your business"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="text-xs font-medium text-neutral-600 mb-1.5 block"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    maxLength={4500}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-neutral-200 text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                    placeholder="What businesses do you run, and what would you like to make easier?"
                  />
                </div>
                {status === 'error' && (
                  <p role="alert" className="text-sm text-red-700">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-black text-white text-sm font-medium py-3.5 rounded-full hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? 'Sending...' : 'Request my demo'}
                </button>
                <p className="text-xs text-neutral-600">
                  We use these details to respond to your request.{' '}
                  <a className="underline" href="/privacy">
                    Privacy policy
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
