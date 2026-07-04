'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { VerticalConfig } from '@/config/vertical/types';

interface Props {
  locale: string;
  config: VerticalConfig;
}

export function ContactSection({ locale, config }: Props) {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, locale }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-white py-20">
      <div className="mx-auto max-w-xl px-4">
        <h2 id="contact-heading" className="mb-8 text-center text-3xl font-bold text-slate-900">
          {t('title')}
        </h2>
        {status === 'success' ? (
          <p className="rounded-xl bg-green-50 p-6 text-center text-green-700">{t('success')}</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {config.formFields.map((field) => {
              const label = t(field.name as Parameters<typeof t>[0]);
              const commonProps = {
                id: field.name,
                name: field.name,
                required: field.required,
                className:
                  'w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-amber-500 focus:outline-none',
                value: formData[field.name] ?? '',
                onChange: (
                  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
                ) => setFormData((p) => ({ ...p, [field.name]: e.target.value })),
              };

              return (
                <div key={field.name}>
                  <label htmlFor={field.name} className="mb-1 block text-sm font-medium text-slate-700">
                    {label}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea {...commonProps} rows={4} />
                  ) : field.type === 'select' && field.options ? (
                    <select {...commonProps}>
                      <option value="">—</option>
                      {field.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input {...commonProps} type={field.type} />
                  )}
                </div>
              );
            })}
            {status === 'error' && (
              <p className="text-sm text-red-600">{t('error')}</p>
            )}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full rounded-full bg-amber-500 py-3 font-semibold text-slate-900 transition hover:bg-amber-400 disabled:opacity-60"
            >
              {t('submit')}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
