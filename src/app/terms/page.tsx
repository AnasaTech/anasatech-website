import { pageMetadata } from '@/lib/seo';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TermsContent from './terms-content';

export const metadata = pageMetadata(
  'Terms of Service | Luxe AI',
  'Terms and conditions for using Luxe AI by Kintari Technologies Limited.',
  '/terms',
);

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <TermsContent />
      </main>
      <Footer />
    </>
  );
}
