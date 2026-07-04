import type { VerticalConfig } from './types';

export const lawyersConfig: VerticalConfig = {
  id: 'lawyers',
  name: 'Law Firm',
  schemaTypes: ['LegalService', 'LocalBusiness'],
  services: [
    { key: 'family', icon: '⚖️', schemaType: 'LegalService' },
    { key: 'real_estate', icon: '🏠', schemaType: 'LegalService' },
    { key: 'corporate', icon: '🏢', schemaType: 'LegalService' },
    { key: 'labor', icon: '👷', schemaType: 'LegalService' },
    { key: 'criminal', icon: '🔒', schemaType: 'LegalService' },
    { key: 'civil', icon: '📋', schemaType: 'LegalService' },
  ],
  formFields: [
    { name: 'name', type: 'text', required: true },
    { name: 'phone', type: 'tel', required: true },
    { name: 'email', type: 'email', required: false },
    {
      name: 'subject',
      type: 'select',
      required: true,
      options: ['family', 'real_estate', 'corporate', 'labor', 'criminal', 'civil', 'other'],
    },
    { name: 'message', type: 'textarea', required: false },
  ],
  leadLabel: {
    category: 'legal',
    source: 'website',
    priority: 'high',
  },
  legal: {
    hasAccessibilityStatement: true,
    accessibilityStandard: 'IS-5568',
    hasPrivacyPolicy: true,
    requiresCookieConsent: true,
    gdprApplicable: false,
  },
  chatSystemPrompt:
    'You are a helpful assistant for a law firm. Answer general legal questions politely. Always recommend consulting with a licensed attorney for specific advice. Do not give legal advice. Respond in the language the user writes in.',
  n8nWorkflows: {
    lead: 'PLACEHOLDER_LEAD_WEBHOOK',
    chat: 'PLACEHOLDER_CHAT_WEBHOOK',
  },
};

export default lawyersConfig;
