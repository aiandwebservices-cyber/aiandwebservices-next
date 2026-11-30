import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/preview/', '/api/', '/samples/', '/intro/', '/qr-test/', '/checklist/'],
      },
    ],
    sitemap: 'https://www.aiandwebservices.com/sitemap.xml',
  };
}
