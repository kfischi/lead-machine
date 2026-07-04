import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal.accessibility' });
  return { title: t('title') };
}

export default async function AccessibilityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'legal.accessibility' });

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <article>
        <h1 className="mb-6 text-3xl font-bold text-slate-900">{t('title')}</h1>
        <p className="mb-4 text-slate-600">
          {locale === 'he'
            ? `אתר זה עומד בדרישות ${t('standard')} לנגישות אתרי אינטרנט.`
            : `This website complies with ${t('standard')} web accessibility requirements.`}
        </p>
        <section className="prose prose-slate max-w-none">
          <h2>{locale === 'he' ? 'רמת נגישות' : 'Accessibility Level'}</h2>
          <p>WCAG 2.1 AA</p>
          <h2>{locale === 'he' ? 'יצירת קשר בנושא נגישות' : 'Accessibility Contact'}</h2>
          <p>
            {locale === 'he'
              ? 'לפניות בנושא נגישות יש לפנות למייל: accessibility@example.com'
              : 'For accessibility issues: accessibility@example.com'}
          </p>
        </section>
      </article>
    </main>
  );
}
