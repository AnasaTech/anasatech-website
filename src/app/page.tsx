import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HashScroll from '@/components/ui/HashScroll';
import HeroSection from '@/components/sections/HeroSection';
import OwnerConfidenceSection from '@/components/sections/OwnerConfidenceSection';
import MultiCompanySection from '@/components/sections/MultiCompanySection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import AIShowcaseSection from '@/components/sections/AIShowcaseSection';
import UseCasesSection from '@/components/sections/UseCasesSection';
import InterconnectionSection from '@/components/sections/InterconnectionSection';
import CustomerSpotlightSection from '@/components/sections/CustomerSpotlightSection';
import PaymentBanner from '@/components/sections/PaymentBanner';
import PricingAndFAQSection from '@/components/sections/PricingAndFAQSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HashScroll />
        <HeroSection />
        <OwnerConfidenceSection />
        <MultiCompanySection />
        <FeaturesSection />
        <CustomerSpotlightSection />
        <UseCasesSection />
        <AIShowcaseSection />
        <InterconnectionSection />
        <PaymentBanner />
        <PricingAndFAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
