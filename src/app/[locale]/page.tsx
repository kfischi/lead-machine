import { setRequestLocale } from 'next-intl/server';
import { buildMetadata, buildLegalServiceSchema } from '@/lib/seo-config';
import lawyersConfig from '@/config/vertical/lawyers';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ChatBot } from '@/components/ai/ChatBot';
import { CookieConsent } from '@/components/legal/CookieConsent';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const pageName = locale === 'he' ? 'ראשי' : 'Home';
  return buildMetadata(locale, pageName, lawyersConfig);
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const schema = buildLegalServiceSchema(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main>
        <HeroSection locale={locale} />
        <ServicesSection locale={locale} config={lawyersConfig} />
        <AboutSection locale={locale} />
        <ContactSection locale={locale} config={lawyersConfig} />
      </main>
      <ChatBot locale={locale} />
      <CookieConsent locale={locale} />
    </>
  );
}
