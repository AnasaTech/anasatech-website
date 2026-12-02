'use client';

import { motion, useReducedMotion } from 'framer-motion';
import LoadingImage from '@/components/ui/LoadingImage';

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    initial: false as const,
    animate: { opacity: 1, y: 0 },
  };

  const fadeIn = {
    initial: false as const,
    animate: { opacity: 1, y: 0, scale: 1 },
  };

  const transition = (delay: number) =>
    shouldReduceMotion
      ? { duration: 0 }
      : { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] };

  return (
    <section id="hero" className="relative overflow-hidden bg-[#f3f3f3] px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-36">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-32 top-12 h-[480px] w-[480px] rounded-full border border-neutral-200/70" />
        <div className="absolute -right-16 top-28 h-[350px] w-[350px] rounded-full border border-neutral-200/50" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 xl:gap-16">
        <div className="relative z-10 min-w-0 max-w-xl">
          <motion.h1
            className="text-[36px] font-medium leading-[1.12] tracking-tight text-black sm:text-[44px] xl:text-[52px]"
            {...fadeUp}
            transition={transition(0.1)}
          >
            <span className="block text-balance">Know how your business is doing.</span>
            <span className="mt-1 block text-blue-600">Even when you&apos;re away.</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-lg text-base leading-relaxed text-neutral-600 sm:text-lg"
            {...fadeUp}
            transition={transition(0.2)}
          >
            You&apos;ve worked hard to build your business. Keep sales, stock and your team in view
            across your companies and branches, so you can make decisions with confidence.
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap items-center gap-3"
            {...fadeUp}
            transition={transition(0.3)}
          >
            <a
              href="#cta"
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-black py-2 pl-5 pr-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Request a demo
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </span>
            </a>
            <a href="#products" className="inline-flex min-h-11 items-center justify-center rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-neutral-50">
              Explore the features
            </a>
          </motion.div>
          <motion.p className="mt-6 max-w-sm text-sm leading-relaxed text-neutral-600" {...fadeUp} transition={transition(0.4)}>
            One shop today. A restaurant tomorrow.<br />One place to manage both.
          </motion.p>
        </div>

        <motion.figure
          aria-label="Luxe AI on desktop and mobile"
          className="relative mx-auto w-full min-w-0 max-w-2xl py-6 lg:py-10"
          {...fadeIn}
          transition={transition(0.3)}
        >
          <div className="relative pb-5 pr-[8%] sm:pb-8">
            <div className="relative w-full">
              <div className="rounded-t-xl bg-[#e2e3e5] p-1.5 shadow-lg sm:rounded-t-2xl sm:p-2">
                <div className="overflow-hidden rounded-lg bg-white p-0.5 sm:p-1">
                  <LoadingImage
                    src="/dashboard.png"
                    alt="Luxe AI dashboard showing sales, orders and stock at a glance"
                    width={3456}
                    height={1776}
                    sizes="(min-width: 1280px) 560px, (min-width: 1024px) 44vw, (min-width: 768px) 600px, 88vw"
                    className="h-auto w-full rounded-md"
                    priority
                  />
                </div>
              </div>
              <div aria-hidden="true" className="flex h-4 items-center justify-center rounded-b-lg bg-[#e2e3e5] sm:h-6">
                <div className="h-2 w-2 rounded-full bg-[#c8c9cb] sm:h-3 sm:w-3" />
              </div>
              <div aria-hidden="true" className="flex flex-col items-center">
                <div className="h-5 w-[8%] rounded-b-sm bg-gradient-to-b from-[#d4d5d7] to-[#bbbcbe] sm:h-8" />
                <div className="h-1 w-[22%] rounded-full bg-[#c8c9cb] shadow-sm sm:h-1.5" />
              </div>
            </div>

            <div className="absolute bottom-0 right-0 z-10 w-[27%] max-w-[180px]">
              <div className="rounded-[1.1rem] bg-[#2c2c2e] p-[3px] shadow-xl ring-1 ring-[#48484a] sm:rounded-[1.6rem] sm:p-1">
                <div className="relative overflow-hidden rounded-[.9rem] bg-black sm:rounded-[1.35rem]">
                  <div aria-hidden="true" className="absolute left-1/2 top-[5px] z-10 h-[7px] w-[28%] -translate-x-1/2 rounded-full bg-black sm:top-2 sm:h-[10px]" />
                  <LoadingImage
                    src="/mobile-pos.png"
                    alt="Luxe AI mobile POS showing products available for sale"
                    width={748}
                    height={1622}
                    sizes="(min-width: 1280px) 170px, (min-width: 1024px) 13vw, (min-width: 768px) 180px, 26vw"
                    className="h-auto w-full"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
