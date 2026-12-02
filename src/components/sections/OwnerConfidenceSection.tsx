import { HiChartBar, HiUserGroup, HiBuildingStorefront } from 'react-icons/hi2';

const outcomes = [
  {
    icon: HiChartBar,
    title: 'Know where you stand',
    description: 'See sales, returns and expenses together. Start your next decision with a clearer picture of the day.',
  },
  {
    icon: HiUserGroup,
    title: 'Give your team clear responsibilities',
    description: 'Choose who can sell, manage stock or see financial information. Give people the access they need to do their work.',
  },
  {
    icon: HiBuildingStorefront,
    title: 'Stay connected when you step away',
    description: 'Check what is happening across your companies and branches from your phone or computer, wherever you are online.',
  },
];

export default function OwnerConfidenceSection() {
  return (
    <section aria-labelledby="owner-confidence-heading" className="bg-white px-4 py-12 sm:px-6 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-blue-600">Built around your working day</p>
          <h2 id="owner-confidence-heading" className="text-2xl leading-tight text-black sm:text-3xl md:text-4xl">
            Feel more in control of the business you&apos;ve built.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            You shouldn&apos;t have to piece together every answer from phone calls, notebooks and messages.
            Bring the details together, and give yourself room to focus on what comes next.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {outcomes.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 md:p-8">
              <Icon aria-hidden="true" className="mb-5 h-7 w-7 text-blue-600" />
              <h3 className="mb-3 text-lg font-medium text-black">{title}</h3>
              <p className="text-sm leading-relaxed text-neutral-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
