import Link from 'next/link';
const questions = [
  {
    question: 'Can I manage different businesses in one account?',
    answer:
      'Yes. Create a separate company for each business and add branches for its locations. Each company keeps its own products, stock, sales and team access.',
  },
  {
    question: 'Can you help me move from my current system?',
    answer:
      'Talk to us about your current system and the data you can export. We will review what can be imported and agree on the migration scope before you switch.',
  },
  {
    question: 'Does the POS work without an internet connection?',
    answer:
      'You can look up previously synced products and prices during a connection interruption. Completing sales and processing online payments require an internet connection.',
  },
  {
    question: 'Does every employee need access to Luxe HR?',
    answer:
      'No. Your company decides who has HR access. Permissions control which employees and branches a user can manage and who can see financial information.',
  },
  {
    question: 'How do billing and adding branches work?',
    answer:
      'Your quote confirms the billing period, included products and locations, and how additions are charged. Branch activation follows your subscription and payment arrangements.',
  },
];

export default function PricingAndFAQSection() {
  return (
    <section
      id="plans"
      aria-labelledby="plans-title"
      className="scroll-mt-24 bg-white px-4 py-12 sm:px-6 md:px-8 md:py-16"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-blue-600">
            Getting started
          </p>
          <h2
            id="plans-title"
            className="text-2xl leading-tight text-black sm:text-3xl md:text-4xl"
          >
            A plan that fits how you work.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-600">
            Pricing depends on the products you need, your company and branch setup, and your HR
            access requirements. Tell us about your business for a clear quote before you commit.
          </p>
          <Link
            href="/#cta"
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-black px-6 py-3 text-sm font-medium text-white"
          >
            Discuss plans and pricing
          </Link>
        </div>
        <div className="space-y-3" aria-label="Frequently asked questions">
          {questions.map((item) => (
            <details key={item.question} className="rounded-xl border border-neutral-200 p-5">
              <summary className="cursor-pointer font-medium text-black">{item.question}</summary>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
