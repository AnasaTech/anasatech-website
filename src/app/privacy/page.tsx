import { pageMetadata } from '@/lib/seo';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PrivacyContent from './privacy-content';

export const metadata = pageMetadata(
  'Privacy Policy | Luxe AI',
  'Learn how Luxe AI by Kintari Technologies Limited collects, uses, and protects your personal data.',
  '/privacy',
);

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <PrivacyContent />
      </main>
      <Footer />
    </>
  );
}
