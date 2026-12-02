import { HiBuildingStorefront, HiCake, HiPlus } from 'react-icons/hi2';

const companies = [
  { icon: HiBuildingStorefront, title: 'Your retail shop', detail: 'Its own products, team and records', color: 'bg-blue-50 text-blue-700' },
  { icon: HiCake, title: 'Your restaurant', detail: 'A separate company in the same account', color: 'bg-amber-50 text-amber-800' },
  { icon: HiPlus, title: 'Your next business', detail: 'Create a company as your plans grow', color: 'bg-emerald-50 text-emerald-800' },
];

export default function MultiCompanySection() {
  return (
    <section id="multiple-companies" aria-labelledby="multi-company-heading" className="scroll-mt-24 bg-[#f3f3f3] px-4 py-12 sm:px-6 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-blue-600">One account. More possibilities.</p>
          <h2 id="multi-company-heading" className="text-2xl leading-tight text-black sm:text-3xl md:text-4xl">
            Your next business belongs here, too.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-600">
            Opening a different kind of business shouldn&apos;t mean learning a different system.
            Create a company for your shop, restaurant or next venture in Luxe AI, and manage
            your businesses from one account.
          </p>
          <ul className="mt-6 space-y-4 text-sm leading-relaxed text-neutral-700">
            <li><strong className="font-medium text-black">Separate businesses, separate records.</strong> Each company has its own products, sales, stock, team access and reports.</li>
            <li><strong className="font-medium text-black">More locations for the same business?</strong> Add branches within that company and keep its operations together.</li>
            <li><strong className="font-medium text-black">One familiar place to work.</strong> Switch between the companies and branches you have access to.</li>
          </ul>
          <a href="#cta" className="mt-7 inline-flex items-center rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800">
            Let&apos;s talk about your businesses
          </a>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-8">
          <div className="mb-6 border-b border-neutral-100 pb-5">
            <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">An example of your setup</p>
            <p className="mt-2 text-xl font-medium text-black">All your businesses. One place.</p>
          </div>
          <div className="space-y-4">
            {companies.map(({ icon: Icon, title, detail, color }) => (
              <div key={title} className="flex items-center gap-4 rounded-xl border border-neutral-200 p-4">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}><Icon aria-hidden="true" className="h-6 w-6" /></span>
                <div><p className="font-medium text-black">{title}</p><p className="mt-1 text-sm text-neutral-600">{detail}</p></div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-neutral-500">Company and branch setup follows your subscription and access permissions.</p>
        </div>
      </div>
    </section>
  );
}
