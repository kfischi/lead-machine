'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import type { VerticalConfig } from '@/config/vertical/types';

interface Props {
  locale: string;
  config: VerticalConfig;
}

export function ServicesSection({ config }: Props) {
  const t = useTranslations('services');

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <header className="mb-12 text-center">
          <h2 id="services-heading" className="mb-3 text-3xl font-bold text-slate-900">
            {t('title')}
          </h2>
          <p className="text-slate-600">{t('subtitle')}</p>
        </header>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {config.services.map((service, i) => (
            <motion.li
              key={service.key}
              className="rounded-xl border border-slate-200 p-6 shadow-sm transition hover:shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <span className="mb-3 block text-3xl" aria-hidden>
                {service.icon}
              </span>
              <h3 className="text-lg font-semibold text-slate-800">
                {t(`items.${service.key}`)}
              </h3>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
