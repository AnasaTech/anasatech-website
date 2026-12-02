import type { MetadataRoute } from 'next';
import { publicConfig } from '@/lib/public-config';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/about', '/ai-chat', '/intelligence', '/careers', '/privacy', '/terms'].map(
    (path) => ({
      url: `${publicConfig.siteUrl}${path}`,
      changeFrequency: path ? 'monthly' : 'weekly',
      priority: path ? 0.6 : 1,
    }),
  );
}
