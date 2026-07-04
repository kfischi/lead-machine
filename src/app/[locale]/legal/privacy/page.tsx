import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal.privacy' });
  return { title: t('title') };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'legal.privacy' });

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <article>
        <h1 className="mb-6 text-3xl font-bold text-slate-900">{t('title')}</h1>
        <p className="text-slate-500">
          {t('lastUpdated')}: {new Date().toLocaleDateString(locale === 'he' ? 'he-IL' : 'en-US')}
        </p>
        <section className="prose prose-slate mt-8 max-w-none">
          <p>
            {locale === 'he'
              ? 'מדיניות פרטיות זו מתארת כיצד אנו אוספים, משתמשים ומגנים על המידע האישי שלך. יש למלא תוכן מלא לאחר ייעוץ עם עורך דין.'
              : 'This privacy policy describes how we collect, use, and protect your personal information. Full content should be filled in after legal consultation.'}
          </p>
        </section>
      </article>
    </main>
  );
}
