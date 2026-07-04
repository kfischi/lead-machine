import type { Metadata } from 'next';
import type { VerticalConfig } from '@/config/vertical/types';

export function buildMetadata(
  locale: string,
  pageName: string,
  config: VerticalConfig,
  override: Partial<Metadata> = {}
): Metadata {
  const isHe = locale === 'he';
  const siteName = isHe ? 'משרד עורכי דין' : config.name;
  const title = isHe ? `${pageName} | ${siteName}` : `${pageName} | ${siteName}`;

  return {
    title,
    description: isHe
      ? 'ליווי משפטי מקצועי ואישי — פנה אלינו לייעוץ חינם'
      : 'Professional & personal legal counsel — contact us for a free consultation',
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com'),
    alternates: {
      canonical: `/${locale}`,
      languages: { he: '/he', en: '/en' },
    },
    openGraph: {
      locale: locale === 'he' ? 'he_IL' : 'en_US',
      type: 'website',
      siteName,
    },
    ...override,
  };
}

export function buildLegalServiceSchema(locale: string) {
  const isHe = locale === 'he';
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: isHe ? 'משרד עורכי דין' : 'Law Firm',
    description: isHe ? 'שירותים משפטיים מקצועיים' : 'Professional legal services',
    areaServed: { '@type': 'Country', name: 'Israel' },
    availableLanguage: ['Hebrew', 'English'],
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com',
  };
}

export function buildFAQSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
