import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono, Poppins } from "next/font/google";
import { pageMetadata } from '@/lib/seo';
import AnalyticsConsent from '@/components/layout/AnalyticsConsent';
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1e40af",
};

export const metadata: Metadata = {
  ...pageMetadata('Luxe AI | Every Business You Build, in One Place',
    "Feel more in control of the businesses you've built. Manage sales, stock, teams and reports across separate companies and branches with Luxe AI.", '/'),
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' }],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${geistMono.variable} ${poppins.variable} font-sans antialiased`}
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:p-3 focus:text-black">Skip to content</a>
        {children}
        <AnalyticsConsent measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
      </body>
    </html>
  );
}
