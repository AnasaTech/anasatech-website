'use client';

import Link from 'next/link';

import { publicConfig } from '@/lib/public-config';

import { useState, useRef, useCallback } from 'react';
import { useModalFocus } from '@/hooks/use-modal-focus';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

function ComingSoonModal({ product, onClose }: { product: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useModalFocus(true, dialogRef, onClose);
  const descriptions: Record<string, string> = {
    Homerun: 'Homerun is our upcoming delivery management platform. Smart routing, live tracking, and effortless dispatch — giving your customers the delivery experience they deserve. Coming in a few months.',
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="coming-soon-title"
        tabIndex={-1}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
      >
        <h3 id="coming-soon-title" className="text-xl font-semibold text-black mb-2">{product}</h3>
        <span className="inline-block text-[11px] font-medium text-white bg-black px-3 py-1 rounded-full mb-4">Coming Soon</span>
        <p className="text-sm text-neutral-600 leading-relaxed mb-6">{descriptions[product]}</p>
        <button
          onClick={onClose}
          className="w-full bg-black text-white text-sm font-medium py-3 rounded-full hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          Got it
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Footer() {
  const [modalProduct, setModalProduct] = useState<string | null>(null);
  const closeModal = useCallback(() => setModalProduct(null), []);

  const signInUrl = publicConfig.signInUrl;

  return (
    <>
      <footer className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            {/* Brand + address */}
            <div className="lg:w-1/4">
              <div className="flex items-center gap-2">
                <Image src="/logo.png" alt="Anasatech" width={24} height={24} className="w-6 h-6" />
                <span className="text-lg font-semibold tracking-tight">
                  <span className="text-blue-400">ANASA</span><span className="text-white">TECH</span>
                </span>
              </div>
              <div className="mt-4 text-xs text-neutral-400 leading-relaxed">
                <p>Anasatech</p>
                <p>Accra, Ghana</p>
              </div>
              <p className="mt-6 text-xs text-neutral-500">
                © {new Date().getFullYear()} Anasatech. All rights reserved.
              </p>
            </div>

            {/* Link columns */}
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8">
              {/* Support */}
              <div>
                <h4 className="text-[11px] font-medium tracking-[0.15em] uppercase text-neutral-400 mb-4">Support</h4>
                <ul className="space-y-2">
                  <li><Link href="mailto:support@anasatech.com" className="text-xs text-neutral-300 hover:text-white transition-colors">support@anasatech.com</Link></li>
                  <li><Link href="/#cta" className="text-xs text-neutral-300 hover:text-white transition-colors">Contact Sales</Link></li>
                </ul>
              </div>

              {/* Products */}
              <div>
                <h4 className="text-[11px] font-medium tracking-[0.15em] uppercase text-neutral-400 mb-4">Products</h4>
                <ul className="space-y-2">
                  <li><Link href={signInUrl} className="text-xs text-neutral-300 hover:text-white transition-colors">Luxe AI</Link></li>
                  <li><Link href={signInUrl} className="text-xs text-neutral-300 hover:text-white transition-colors">Luxe HR</Link></li>
                  <li><button type="button" onClick={() => setModalProduct('Homerun')} className="text-sm text-neutral-300 hover:text-white transition-colors cursor-pointer">Homerun</button></li>
                </ul>
              </div>

              {/* AI */}
              <div>
                <h4 className="text-[11px] font-medium tracking-[0.15em] uppercase text-neutral-400 mb-4">AI</h4>
                <ul className="space-y-2">
                  <li><Link href="/ai-chat" className="text-xs text-neutral-300 hover:text-white transition-colors">AI Chat</Link></li>
                  <li><Link href="/intelligence" className="text-xs text-neutral-300 hover:text-white transition-colors">Intelligence</Link></li>
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="text-[11px] font-medium tracking-[0.15em] uppercase text-neutral-400 mb-4">Company</h4>
                <ul className="space-y-2">
                  <li><Link href="/about" className="text-xs text-neutral-300 hover:text-white transition-colors">About Anasatech</Link></li>
                  <li><Link href="/careers" className="text-xs text-neutral-300 hover:text-white transition-colors">Careers</Link></li>
                </ul>
              </div>

              {/* Policy */}
              <div>
                <h4 className="text-[11px] font-medium tracking-[0.15em] uppercase text-neutral-400 mb-4">Policy</h4>
                <ul className="space-y-2">
                  <li><Link href="/privacy" className="text-xs text-neutral-300 hover:text-white transition-colors">Privacy Policy</Link></li>
                  {/^G-[A-Z0-9]{6,}$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '') && <li><button type="button" onClick={() => window.dispatchEvent(new Event('luxe:privacy-choices'))} className="text-xs text-neutral-300 hover:text-white">Privacy choices</button></li>}
                  <li><Link href="/terms" className="text-xs text-neutral-300 hover:text-white transition-colors">Terms of Service</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Coming Soon Modal */}
      <AnimatePresence>
        {modalProduct && (
          <ComingSoonModal product={modalProduct} onClose={closeModal} />
        )}
      </AnimatePresence>
    </>
  );
}
