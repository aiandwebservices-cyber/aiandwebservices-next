import { HOMEPAGE_FAQS as HOME_FAQS } from '@/lib/homepage-faq';
import { getService, listServices } from '@/lib/agent/facts';

const PRICE_VALID_UNTIL = `${new Date().getFullYear() + 1}-12-31`;

/**
 * Schema.jsx — JSON-LD structured data components for AIandWEBservices
 *
 * Usage:
 *   import { OrganizationSchema, LocalBusinessSchema,
 *            HomepageFAQSchema, HomepageServiceSchema,
 *            BlogPostingSchema } from '@/components/Schema';
 *
 * All components render a <script type="application/ld+json"> tag.
 * Safe in both server components and 'use client' components.
 */

// ─── Shared data ──────────────────────────────────────────────────────────────

const ORG = {
  '@type': 'Organization',
  '@id': 'https://www.aiandwebservices.com/#organization',
  name: 'AIandWEBservices',
  url: 'https://www.aiandwebservices.com',
  logo: {
    '@type': 'ImageObject',
    url: 'https://www.aiandwebservices.com/logo-final/logoFINAL-aiandweb-transparent-blacktext.svg',
    width: 260,
    height: 52,
  },
  founder: { '@type': 'Person', name: 'David Pulis', jobTitle: 'Founder & AI Systems Specialist' },
  description:
    'AIandWEBservices builds custom AI chatbots, AI automation, websites, and SEO, AEO and GEO for small businesses. David Pulis does the work himself.',
  keywords: [
    'ai chatbot for small business',
    'custom ai chatbot',
    'ai automation for small business',
    'ai automation services',
    'business automation services',
    'custom ai agent',
    'voice ai for business',
    'small business website design',
    'lead generation website',
    'local seo for small business',
    'google business profile optimization',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'david@aiandwebservices.com',
    telephone: '+1-315-572-0710',
    contactType: 'customer service',
    availableLanguage: 'English',
  },
  sameAs: ['https://t.me/aiandwebservices'],
};

// ─── Helper ───────────────────────────────────────────────────────────────────

function SchemaScript({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ─── 1. Organization — include on every page via layout ───────────────────────

export function OrganizationSchema() {
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        ...ORG,
      }}
    />
  );
}

// ─── 2. LocalBusiness — homepage only ─────────────────────────────────────────

export function LocalBusinessSchema() {
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': 'https://www.aiandwebservices.com/#localbusiness',
        name: 'AIandWEBservices',
        url: 'https://www.aiandwebservices.com',
        description:
          'AIandWEBservices builds AI automation systems, intelligent chatbots, high-converting websites, SEO strategies, and automated marketing pipelines for small and mid-sized businesses. Personal service by David Pulis.',
        telephone: '+1-315-572-0710',
        email: 'david@aiandwebservices.com',
        founder: { '@type': 'Person', name: 'David Pulis' },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Miami',
          addressRegion: 'FL',
          addressCountry: 'US',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: '25.7617',
          longitude: '-80.1918',
        },
        areaServed: { '@type': 'Country', name: 'United States' },
        priceRange: '$$',
        slogan: 'Intelligent solutions. Personal service.',
        keywords: [
          'ai chatbot for small business',
          'custom ai chatbot',
          'ai chatbot for website',
          'ai assistant for business',
          'lead capture chatbot',
          'ai answering service',
          'done for you chatbot',
          'chatbot service',
          'chatbot agency',
          'ai automation for small business',
          'ai automation services',
          'ai workflow automation',
          'business automation services',
          'custom ai solutions',
          'custom ai agent',
          'small business website design',
          'lead generation website',
          'local seo for small business',
          'google business profile optimization',
          'ai seo services',
          'voice ai for business',
          'voice ai answering service',
        ],
        paymentAccepted: ['Credit Card', 'Bank Transfer', 'Cryptocurrency'],
        logo: 'https://www.aiandwebservices.com/logo-final/logoFINAL-aiandweb-transparent-blacktext.svg',
        image: 'https://www.aiandwebservices.com/og-image.jpg',
        sameAs: ['https://t.me/aiandwebservices'],
      }}
    />
  );
}

// ─── 3. Service schemas — one per service, homepage ───────────────────────────
// Names, summaries and prices come from the same modules the service pages render.

function serviceOffer(svc) {
  if (svc.monthly_fee != null) {
    return {
      '@type': 'Offer',
      price: String(svc.monthly_fee),
      priceCurrency: 'USD',
      description: `$${svc.monthly_fee}/month + $${svc.setup_fee} one-time setup`,
    };
  }
  if (svc.starting_price != null) {
    return {
      '@type': 'Offer',
      priceCurrency: 'USD',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: svc.starting_price, priceCurrency: 'USD' },
      description: `Starting at $${svc.starting_price}`,
    };
  }
  return undefined;
}

export function HomepageServiceSchema() {
  const { services } = listServices();
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'AIandWEBservices packages and services',
        url: 'https://www.aiandwebservices.com/#services',
        itemListElement: services.map((svc, i) => {
          const offers = serviceOffer(svc);
          return {
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'Service',
              name: svc.name,
              description: svc.summary,
              url: svc.url,
              provider: { '@id': 'https://www.aiandwebservices.com/#organization' },
              areaServed: { '@type': 'Country', name: 'United States' },
              ...(offers ? { offers } : {}),
            },
          };
        }),
      }}
    />
  );
}

// ─── 4. FAQ schema — homepage FAQ section ─────────────────────────────────────

export function HomepageFAQSchema() {
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      }}
    />
  );
}

// ─── 5. BlogPosting schema — individual blog article pages ────────────────────

export function BlogPostingSchema({ post, slug }) {
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.desc,
        url: `https://www.aiandwebservices.com/blog/${slug}`,
        image: 'https://www.aiandwebservices.com/og-image.jpg',
        datePublished: post.dateISO ?? `${post.date}-01-01`,
        dateModified: post.dateISO ?? `${post.date}-01-01`,
        inLanguage: 'en-US',
        author: {
          '@type': 'Person',
          name: 'David Pulis',
          url: 'https://www.aiandwebservices.com',
        },
        publisher: {
          '@id': 'https://www.aiandwebservices.com/#organization',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://www.aiandwebservices.com/blog/${slug}`,
        },
        keywords: post.tag,
        articleSection: post.tag,
      }}
    />
  );
}

// ─── 6. WebSite schema ──────────────────────────────────

export function WebSiteSchema() {
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': 'https://www.aiandwebservices.com/#website',
        url: 'https://www.aiandwebservices.com',
        name: 'AIandWEBservices',
        publisher: { '@id': 'https://www.aiandwebservices.com/#organization' },
      }}
    />
  );
}

// ─── 7. Service schema — individual service pages ──────────────────────────────
// Accepts the Tier shape from lib/pricing.ts: { slug, name, tagline, monthlyFee, setupFee }

const TIER_KEYWORDS = {
  'ai-automation-starter': [
    'ai chatbot for small business',
    'custom ai chatbot',
    'lead capture chatbot',
    'ai answering service',
    'ai assistant for business',
  ],
  presence: [
    'small business website design',
    'lead generation website',
    'local seo for small business',
    'google business profile optimization',
  ],
  growth: [
    'ai automation for small business',
    'email marketing automation',
    'seo content service',
    'landing page conversion optimization',
  ],
  'revenue-engine': [
    'sales funnel design',
    'ai workflow automation',
    'paid ads setup',
    'ai crm integration',
  ],
  'ai-first': [
    'voice ai for business',
    'voice ai answering service',
    'custom ai agent',
    'knowledge base ai assistant',
  ],
  consulting: [
    'ai consulting',
    'ai strategy consultant',
    'custom chatbot build',
  ],
  'add-ons': [
    'custom chatbot build',
    'landing page service',
    'crm setup service',
  ],
};

export function ServicePageSchema({ tier }) {
  const monthly = Number(tier.monthlyFee) || 0;
  const setup = Number(tier.setupFee) || 0;
  const keywords = TIER_KEYWORDS[tier.slug];
  const page = getService(tier.slug);
  const faq = Array.isArray(page.faq) ? page.faq : [];
  return (
    <>
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `https://www.aiandwebservices.com/services/${tier.slug}/#service`,
        name: tier.name,
        description: typeof page.summary === 'string' ? page.summary : tier.tagline,
        url: `https://www.aiandwebservices.com/services/${tier.slug}`,
        provider: {
          '@id': 'https://www.aiandwebservices.com/#organization',
        },
        areaServed: {
          '@type': 'Country',
          name: 'United States',
        },
        serviceType: 'AI Automation & Digital Services',
        ...(keywords && keywords.length > 0 ? { keywords } : {}),
        offers: {
          '@type': 'Offer',
          price: monthly.toString(),
          priceCurrency: 'USD',
          priceValidUntil: PRICE_VALID_UNTIL,
          description: monthly > 0
            ? `$${monthly}/month${setup > 0 ? ` + $${setup} setup` : ''}`
            : 'Custom quote, project-based pricing',
          availability: 'https://schema.org/InStock',
        },
      }}
    />
    {faq.length > 0 && (
      <SchemaScript
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
    )}
    </>
  );
}

// ─── 8. BreadcrumbList schema — service pages ──────────────────────────────────

export function BreadcrumbListSchema({ serviceName, serviceSlug }) {
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.aiandwebservices.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: 'https://www.aiandwebservices.com/#pricing',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: serviceName,
            item: `https://www.aiandwebservices.com/services/${serviceSlug}`,
          },
        ],
      }}
    />
  );
}

// ─── 9a. BreadcrumbSchema — flexible, accepts items prop ───────────────────────

export function BreadcrumbSchema({ items }) {
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: item.url,
        })),
      }}
    />
  );
}

// ─── 9b. Person schema — founder ───────────────────────────────────────────────

export function PersonSchema() {
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': 'https://www.aiandwebservices.com/#person-david-pulis',
        name: 'David Pulis',
        jobTitle: 'Founder & AI Systems Specialist',
        url: 'https://www.aiandwebservices.com',
        email: 'david@aiandwebservices.com',
        telephone: '+1-315-572-0710',
        knowsAbout: [
          'AI Automation',
          'AI Chatbots',
          'Custom AI Agents',
          'Voice AI',
          'Machine Learning',
          'Web Design',
          'Lead Generation Websites',
          'Local SEO',
          'Google Business Profile Optimization',
          'Digital Marketing',
          'Business Automation',
          'Workflow Automation',
          'Sales Funnel Design',
          'Email Marketing Automation',
        ],
        worksFor: {
          '@id': 'https://www.aiandwebservices.com/#organization',
        },
        sameAs: ['https://t.me/aiandwebservices'],
      }}
    />
  );
}
