'use client';

import { useState, useEffect } from 'react';
import Script from 'next/script';

const storageKey = 'luxe-marketing-analytics-consent-v1';
type Consent = 'granted' | 'denied' | null;
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function applyConsent(id: string, value: Consent) {
  const analytics = window;
  analytics[`ga-disable-${id}`] = value !== 'granted';
  analytics.gtag?.('consent', 'update', {
    analytics_storage: value,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  if (value === 'denied') {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!name.startsWith('luxe_marketing_')) continue;
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      const parts = location.hostname.split('.');
      for (let start = 0; start < parts.length - 1; start++)
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.${parts.slice(start).join('.')}`;
    }
  }
}

export default function AnalyticsConsent({ measurementId }: { measurementId?: string }) {
  const id = measurementId && /^G-[A-Z0-9]{6,}$/.test(measurementId) ? measurementId : undefined;
  const [consent, setConsent] = useState<Consent>(null);
  const [showChoices, setShowChoices] = useState(false);
  useEffect(() => {
    if (!id) return;
    // Read on mount, not during SSR, so the initial HTML matches hydration.
    const restore = () => {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved === 'granted' || saved === 'denied') {
          applyConsent(id, saved);
          setConsent(saved);
          setShowChoices(false);
        } else {
          applyConsent(id, null);
          setConsent(null);
          setShowChoices(true);
        }
      } catch {
        applyConsent(id, null);
        setConsent(null);
        setShowChoices(true);
      }
    };
    const open = () => setShowChoices(true);
    restore();
    window.addEventListener('luxe:privacy-choices', open);
    window.addEventListener('storage', restore);
    return () => {
      window.removeEventListener('luxe:privacy-choices', open);
      window.removeEventListener('storage', restore);
    };
  }, [id]);

  const choose = (value: Exclude<Consent, null>) => {
    if (!id) return;
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      /* Consent remains valid for this page only. */
    }
    applyConsent(id, value);
    setConsent(value);
    setShowChoices(false);
  };
  if (!id) return null;
  return (
    <>
      {consent === 'granted' && (
        <>
          <Script id="luxe-analytics-config" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window['ga-disable-${id}'] = false;
        gtag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
        gtag('js', new Date());
        gtag('config', '${id}', {cookie_prefix:'luxe_marketing', allow_google_signals:false, allow_ad_personalization_signals:false});
      `}</Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
            strategy="afterInteractive"
          />
        </>
      )}
      {showChoices && (
        <aside
          aria-label="Analytics privacy choices"
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl rounded-2xl border border-neutral-200 bg-white p-5 text-sm text-neutral-700 shadow-xl sm:flex sm:items-center sm:gap-6"
        >
          <p className="flex-1">
            With your permission, we use optional analytics cookies to understand how this website
            is used.{' '}
            <a href="/privacy" className="underline">
              Privacy policy
            </a>
          </p>
          <div className="mt-4 flex flex-wrap shrink-0 gap-3 sm:mt-0">
            <button
              type="button"
              className="min-h-11 flex-1 whitespace-nowrap rounded-full border border-neutral-300 px-5 py-2"
              onClick={() => choose('denied')}
            >
              Reject analytics
            </button>
            <button
              type="button"
              className="min-h-11 flex-1 whitespace-nowrap rounded-full bg-black px-5 py-2 text-white"
              onClick={() => choose('granted')}
            >
              Accept analytics
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
