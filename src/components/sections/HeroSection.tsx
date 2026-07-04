'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface Props {
  locale: string;
}

export function HeroSection({ locale }: Props) {
  const t = useTranslations('hero');
  const tNav = useTranslations('nav');

  return (
    <section
      aria-label={tNav('home')}
      className="relative flex min-h-[90vh] flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800 px-4 text-center text-white"
    >
      <motion.h1
        className="mb-4 text-4xl font-bold leading-tight md:text-6xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {t('headline')}
      </motion.h1>
      <motion.p
        className="mb-8 max-w-xl text-lg text-slate-300 md:text-xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {t('subheadline')}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Link
          href={`/${locale}#contact`}
          className="rounded-full bg-amber-500 px-8 py-3 text-lg font-semibold text-slate-900 transition hover:bg-amber-400"
        >
          {t('cta')}
        </Link>
      </motion.div>
    </section>
  );
}
