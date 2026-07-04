'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  locale: string;
}

const STORAGE_KEY = 'cookie_consent';

export function CookieConsent({ locale: _locale }: Props) {
  const t = useTranslations('cookie');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Cookie consent"
          aria-live="polite"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed bottom-0 start-0 end-0 z-50 flex flex-col items-center gap-3 bg-slate-900 px-6 py-4 text-sm text-white sm:flex-row sm:justify-between"
        >
          <p>{t('message')}</p>
          <div className="flex gap-3">
            <button
              onClick={accept}
              className="rounded-full bg-amber-500 px-5 py-2 font-semibold text-slate-900 transition hover:bg-amber-400"
            >
              {t('accept')}
            </button>
            <button
              onClick={decline}
              className="rounded-full border border-slate-500 px-5 py-2 transition hover:border-slate-300"
            >
              {t('decline')}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
