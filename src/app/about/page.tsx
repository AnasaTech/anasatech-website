import { pageMetadata } from '@/lib/seo';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AboutContent from '@/components/sections/AboutContent';

export const metadata = pageMetadata(
  'About | Anasatech',
  'Women-led innovation transforming African businesses with accessible, powerful software solutions.',
  '/about',
);

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
