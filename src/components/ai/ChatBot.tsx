'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface Props {
  locale: string;
}

export function ChatBot({ locale }: Props) {
  const t = useTranslations('chat');
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: t('welcome') },
  ]);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim()) return;
    const userMessage: Message = { role: 'user', content: input };
    const next = [...messages, userMessage];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next, locale }),
      });
      const data = (await res.json()) as { reply?: string };
      setMessages([...next, { role: 'assistant', content: data.reply ?? '...' }]);
    } catch {
      setMessages([...next, { role: 'assistant', content: '⚠️' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={t('title')}
        className="fixed bottom-6 end-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-2xl shadow-lg transition hover:bg-amber-400"
      >
        💬
      </button>
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-label={t('title')}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 end-6 z-50 flex w-80 flex-col rounded-2xl bg-white shadow-2xl"
          >
            <header className="rounded-t-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white">
              {t('title')}
            </header>
            <ul className="flex h-64 flex-col gap-2 overflow-y-auto p-3" role="list">
              {messages.map((m, i) => (
                <li
                  key={i}
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                    m.role === 'user'
                      ? 'ms-auto bg-amber-500 text-slate-900'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {m.content}
                </li>
              ))}
              {loading && (
                <li className="max-w-[85%] rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-400">
                  ...
                </li>
              )}
            </ul>
            <div className="flex gap-2 border-t border-slate-200 p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder={t('placeholder')}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
              <button
                onClick={send}
                disabled={loading}
                className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-slate-900 disabled:opacity-50"
              >
                ↑
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
