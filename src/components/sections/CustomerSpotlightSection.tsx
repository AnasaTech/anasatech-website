import { HiArrowsRightLeft, HiBuildingStorefront, HiChartBar, HiClock, HiCube } from 'react-icons/hi2';

// Active production locations checked 15 November 2026; the warehouse is included in the nine.
const locations = [
  { city: 'Accra', branches: 5 },
  { city: 'Kasoa', branches: 1 },
  { city: 'Kumasi', branches: 3 },
];

const capabilities = [
  {
    icon: HiArrowsRightLeft,
    title: 'Move stock where it is needed',
    description: 'Transfer stock from the warehouse to branches across Accra, Kasoa and Kumasi, with dispatch and receipt recorded in Luxe.',
  },
  {
    icon: HiChartBar,
    title: 'See the whole business',
    description: 'Review sales across the company, then look into an individual branch when a number needs a closer look.',
  },
  {
    icon: HiCube,
    title: 'Keep track of the stock',
    description: 'Follow product quantities and stock movements, with item history to help the team understand what changed.',
  },
];

export default function CustomerSpotlightSection() {
  return (
    <section id="customers" aria-labelledby="customers-heading" className="scroll-mt-24 bg-[#f3f3f3] px-4 py-12 sm:px-6 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-blue-600">Customer spotlight</p>
          <h2 id="customers-heading" className="text-balance text-3xl leading-tight tracking-tight text-black sm:text-4xl md:text-[44px]">
            <span className="block">From 3 branches to 9.</span>
            <span className="block text-balance text-blue-600">Almost two years with <span className="whitespace-nowrap">Luxe AI.</span></span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600">
            Across Accra, Kasoa and Kumasi, Lat &amp; Jay keeps its locations connected through sales, stock and the transfers between them.
          </p>
        </div>

        <article className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-6 sm:p-8 lg:p-12">
              <div className="mb-8 flex items-center gap-4">
                <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-xl font-semibold text-orange-800">LJ</span>
                <div>
                  <h3 className="text-2xl font-semibold text-black">Lat &amp; Jay</h3>
                  <p className="mt-1 text-sm text-neutral-500">Smartphone replacement screens · Ghana</p>
                </div>
              </div>
              <p className="max-w-md text-2xl font-medium leading-snug text-black sm:text-3xl">A bigger business. Every branch still in view.</p>
              <p className="mt-5 text-base leading-relaxed text-neutral-600">
                Lat &amp; Jay has been using Luxe AI for almost two years. During that time,
                the business has grown from 3 branches to 9.
              </p>
              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                Its nine active locations span Accra, Kasoa and Kumasi, with a warehouse
                supporting the other branches. The team can review the business together or look
                into the working day of a single location.
              </p>
              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                Stock transfers are a big part of that day. The team uses Luxe to move stock
                from the warehouse to its branches and follow
                the dispatch, receipt and product history in one place.
              </p>
              <p className="mt-6 border-l-2 border-blue-600 pl-4 text-sm leading-relaxed text-neutral-700">
                The stock moves. The records stay connected.
              </p>
            </div>

            <figure aria-labelledby="lat-jay-growth-caption" className="m-4 mt-0 rounded-2xl bg-neutral-50 p-6 sm:m-6 sm:mt-0 sm:p-8 lg:m-8 lg:ml-0 lg:flex lg:flex-col lg:justify-center">
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-neutral-500">The journey so far</p>
              <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
                <div>
                  <p className="text-5xl font-medium leading-none tracking-tight text-neutral-600 sm:text-6xl">3</p>
                  <p className="mt-3 text-sm text-neutral-600">Branches at the start</p>
                </div>
                <svg aria-hidden="true" className="h-6 w-8 text-neutral-400 sm:w-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 48 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2 12h42M35 3l9 9-9 9" /></svg>
                <div>
                  <p className="text-7xl font-medium leading-none tracking-tight text-blue-600 sm:text-8xl">9</p>
                  <p className="mt-3 text-sm font-medium text-black">Branches today</p>
                </div>
              </div>
              <dl aria-label="Branches by location" className="mt-8 space-y-3">
                {locations.map(location => (
                  <div key={location.city} className="flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-white px-4 py-3">
                    <dt className="flex items-center gap-2 text-sm font-medium text-black">
                      <HiBuildingStorefront aria-hidden="true" className="h-4 w-4 text-neutral-500" />
                      {location.city}
                    </dt>
                    <dd className="text-lg font-medium tabular-nums text-black">{location.branches}</dd>
                  </div>
                ))}
              </dl>
              <figcaption id="lat-jay-growth-caption" className="mt-5 text-sm leading-relaxed text-neutral-600">Nine active locations, including the warehouse. One connected view.</figcaption>
              <div className="mt-6 flex items-center gap-3 border-t border-neutral-200 pt-5 text-sm text-neutral-700">
                <HiClock aria-hidden="true" className="h-5 w-5 shrink-0 text-blue-600" />
                <span>Almost two years using Luxe AI</span>
              </div>
            </figure>
          </div>

          <div className="grid gap-6 border-t border-neutral-200 p-6 sm:p-8 md:grid-cols-3 lg:gap-8 lg:p-10">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <Icon aria-hidden="true" className="mb-4 h-6 w-6 text-blue-600" />
                <h4 className="text-base font-medium text-black">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{description}</p>
              </div>
            ))}
          </div>
        </article>

        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-neutral-700">Building your next branch? Keep a familiar place to manage it.</p>
          <a href="#cta" className="inline-flex shrink-0 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800">See Luxe for your business</a>
        </div>
      </div>
    </section>
  );
}
