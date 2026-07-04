'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

interface Props {
  locale: string;
}

export function AboutSection({ locale: _locale }: Props) {
  const t = useTranslations('about');

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 id="about-heading" className="mb-4 text-3xl font-bold text-slate-900">
            {t('title')}
          </h2>
          <p className="text-lg leading-relaxed text-slate-600">{t('description')}</p>
        </motion.article>
      </div>
    </section>
  );
}
