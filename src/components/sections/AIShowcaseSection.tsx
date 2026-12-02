'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';

interface Message {
  sender: 'ai' | 'user';
  text: string;
  label?: string;
}

interface Conversation {
  title: string;
  messages: Message[];
}

const conversations: Conversation[] = [
  {
    title: 'Understand the day',
    messages: [
      { sender: 'user', text: 'How did sales go today?' },
      { sender: 'ai', text: 'In this example, recorded sales are GHS 9,840 and processed returns are GHS 240. That leaves net sales of GHS 9,600.' },
      { sender: 'user', text: 'Which products sold the most?' },
      { sender: 'ai', text: 'Your leading products by quantity in this sample are bottled water, fruit juice and biscuits. You can review the sales report for the item-by-item breakdown.' },
    ],
  },
  {
    title: 'Know what needs restocking',
    messages: [
      { sender: 'user', text: 'Which items are below their minimum stock level?' },
      { sender: 'ai', text: 'In this sample, bottled water has 4 units left against a minimum of 10. Fruit juice has 3 against a minimum of 8.' },
      { sender: 'user', text: 'What should I look at before ordering more?' },
      { sender: 'ai', text: 'Review recent sales and stock in your other branches, then decide whether to arrange a transfer or a new purchase.' },
    ],
  },
  {
    title: 'Keep branches in view',
    messages: [
      { sender: 'user', text: 'Show me sales by branch for this company.' },
      { sender: 'ai', text: 'In this example, Main Branch recorded GHS 5,800 in net sales and Circle Branch recorded GHS 3,800, for a company total of GHS 9,600.' },
      { sender: 'user', text: 'Can I look into Circle Branch?' },
      { sender: 'ai', text: 'Yes. Open its sales report to review orders, products and returns for the period you want to understand.' },
    ],
  },
];

function AIAvatar({ shimmer = false }: { shimmer?: boolean }) {
  return (
    <div className="relative w-8 h-8 shrink-0 m-1">
      {/* Spiky shimmer - only when typing */}
      {shimmer && (
        <div className="absolute inset-[-4px] rounded-full" style={{ background: 'conic-gradient(from 0deg, #fbbf24, #d97706, transparent, #fbbf24, transparent, #d97706, #fbbf24)', animation: 'spin 2.5s linear infinite', mask: 'radial-gradient(circle, transparent 55%, black 56%)', WebkitMask: 'radial-gradient(circle, transparent 55%, black 56%)' }} />
      )}
      <Image src="/luxe-ai-sphere.png" alt="Luxe AI" width={32} height={32} className="relative rounded-full w-full h-full object-cover" />
    </div>
  );
}

function UserAvatar() {
  return <Image src="/profile-picture.png" alt="" width={24} height={24} className="rounded-full w-6 h-6 shrink-0 object-cover" />;
}

export default function AIShowcaseSection() {
  const shouldReduceMotion = useReducedMotion();
  const [convoIndex, setConvoIndex] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState(conversations[0].messages.length);
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentConvo = conversations[convoIndex];
  const currentMessage = currentConvo.messages[visibleMessages];

  useEffect(() => {
    if (shouldReduceMotion) return;

    if (visibleMessages >= currentConvo.messages.length) {
      // All messages shown, wait then move to next conversation
      const timeout = setTimeout(() => {
        setConvoIndex((prev) => (prev + 1) % conversations.length);
        setVisibleMessages(0);
        setTypedText('');
      }, 3000);
      return () => clearTimeout(timeout);
    }

    // Type out current message character by character
    const msg = currentConvo.messages[visibleMessages];
    const start = setTimeout(() => { setIsTyping(true); setTypedText(''); }, 0);
    let advance: ReturnType<typeof setTimeout> | undefined;
    let charIndex = 0;

    intervalRef.current = setInterval(() => {
      if (charIndex < msg.text.length) {
        setTypedText(msg.text.slice(0, charIndex + 1));
        charIndex++;
      } else {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsTyping(false);
        // Wait before showing next message
        advance = setTimeout(() => {
          setVisibleMessages((prev) => prev + 1);
        }, 800);
      }
    }, 20);

    return () => {
      clearTimeout(start);
      clearTimeout(advance);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [visibleMessages, convoIndex, currentConvo.messages, shouldReduceMotion]);

  const fadeUp = {
    initial: false as const,
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    ...(shouldReduceMotion ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } } : {}),
  };

  return (
    <section className="relative py-10 md:py-14 lg:py-16 px-4 sm:px-6 md:px-8 overflow-hidden" style={{ backgroundColor: '#0a0a0a' }}>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-600/4 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Header */}
        <motion.div
          className="text-center mb-10 md:mb-14"
          transition={{ duration: 0.6 }}
          {...fadeUp}
        >
          <span className="inline-block text-xs font-medium tracking-[0.15em] uppercase text-blue-400 mb-4">
            Ask in everyday language
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[48px] text-white leading-[1.1] font-medium">
            A clearer answer to your next question.
          </h2>
          <p className="mt-4 text-sm md:text-base text-neutral-400 leading-relaxed max-w-lg mx-auto">
            Start with the questions already on your mind about sales, stock and the company you&apos;re managing.
          </p>
          <p className="mt-4 text-xs text-blue-300">Illustrative conversations with sample data. These are not live customer records.</p>
        </motion.div>

        {/* Chat area - directly on section */}
        <motion.div
          className="max-w-2xl mx-auto"
          transition={{ duration: 0.7, delay: 0.1 }}
          {...fadeUp}
        >
          {/* Current conversation label - slides between names */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/[0.1]" />
            <motion.span
              key={convoIndex}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-xs font-medium tracking-wide uppercase text-neutral-400"
            >
              {currentConvo.title}
            </motion.span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/[0.1]" />
          </div>

          {/* Messages */}
          <div className="h-[380px] md:h-[420px] flex flex-col justify-end space-y-4 overflow-hidden">
            {currentConvo.messages.slice(0, shouldReduceMotion ? currentConvo.messages.length : visibleMessages).map((msg, idx) => (
              <div key={`${convoIndex}-${idx}`} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                {msg.sender === 'ai' ? <AIAvatar /> : <UserAvatar />}
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.sender === 'ai'
                    ? 'bg-white/[0.06] backdrop-blur-md border border-white/[0.08] rounded-tl-sm'
                    : 'bg-white/[0.08] backdrop-blur-md border border-white/[0.1] rounded-tr-sm'
                }`}>
                  {msg.label && <p className="text-[9px] text-green-400 font-medium mb-1">{msg.label}</p>}
                  <p className="text-[13px] text-neutral-200 leading-relaxed whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}

            {/* Currently typing message */}
            {visibleMessages < currentConvo.messages.length && typedText && (
              <div className={`flex items-start gap-3 ${currentMessage?.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                {currentMessage?.sender === 'ai' ? <AIAvatar shimmer /> : <UserAvatar />}
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  currentMessage?.sender === 'ai'
                    ? 'bg-white/[0.06] backdrop-blur-md border border-white/[0.08] rounded-tl-sm'
                    : 'bg-white/[0.08] backdrop-blur-md border border-white/[0.1] rounded-tr-sm'
                }`}>
                  {currentMessage?.label && <p className="text-[9px] text-green-400 font-medium mb-1">{currentMessage.label}</p>}
                  <p className="text-[13px] text-neutral-200 leading-relaxed whitespace-pre-line">{typedText}{isTyping && <span className="animate-pulse">|</span>}</p>
                </div>
              </div>
            )}

            {/* End-of-conversation branding */}
            {visibleMessages >= currentConvo.messages.length && (
              <motion.div
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center py-6"
              >
                <div className="relative w-10 h-10 mb-3">
                  <div className="absolute inset-[-4px] rounded-full" style={{ background: 'conic-gradient(from 0deg, #fbbf24, #d97706, transparent, #fbbf24, transparent, #d97706, #fbbf24)', animation: 'spin 2.5s linear infinite', mask: 'radial-gradient(circle, transparent 55%, black 56%)', WebkitMask: 'radial-gradient(circle, transparent 55%, black 56%)' }} />
                  <Image src="/luxe-ai-sphere.png" alt="Luxe AI" width={40} height={40} className="relative rounded-full w-full h-full object-cover" />
                </div>
                <p className="text-sm font-semibold text-white">Luxe AI</p>
                <p className="text-xs text-neutral-400 mt-0.5">More clarity for your next decision.</p>
              </motion.div>
            )}
          </div>

          {/* Progress indicator - dots showing which conversation */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {conversations.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => { setConvoIndex(idx); setVisibleMessages(0); setTypedText(''); }}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                  idx === convoIndex ? 'w-6 bg-blue-400' : 'w-1.5 bg-neutral-700'
                }`}
                aria-label={`View ${conversations[idx].title}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Bottom: AI capabilities - horizontal on all screens */}
        <motion.div
          className="mt-10 md:mt-16 flex flex-row justify-center gap-6 md:gap-8 flex-wrap"
          transition={{ duration: 0.7, delay: 0.3 }}
          {...fadeUp}
        >
          {[
            { title: 'Sales clarity', desc: 'Explore recorded sales and returns.' },
            { title: 'Stock questions', desc: 'See where stock needs attention.' },
            { title: 'Company context', desc: 'Focus on the business you are managing.' },
          ].map((item) => (
            <div key={item.title} className="text-center">
              <h4 className="text-xs font-medium text-white">{item.title}</h4>
              <p className="text-[11px] text-neutral-500 mt-0.5">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
