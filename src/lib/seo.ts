import type { Metadata } from 'next';
import { publicConfig } from './public-config';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    metadataBase: new URL(publicConfig.siteUrl),
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Luxe AI',
      type: 'website',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'Luxe AI — Every business you build, in one place',
        },
      ],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  };
}
