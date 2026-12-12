import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/privacy', '/terms', '/cookies'];

  return paths.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date('2026-12-12'),
  }));
}
