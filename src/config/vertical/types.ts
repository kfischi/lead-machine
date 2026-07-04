export type SchemaType = 'LegalService' | 'MedicalBusiness' | 'AccountingService' | 'RealEstateAgent' | 'LocalBusiness';

export interface ServiceItem {
  key: string;
  icon?: string;
  schemaType?: string;
}

export interface FormField {
  name: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  required: boolean;
  options?: string[];
}

export interface LeadLabel {
  category: string;
  source: string;
  priority: 'high' | 'medium' | 'low';
}

export interface LegalRequirement {
  hasAccessibilityStatement: boolean;
  accessibilityStandard?: string;
  hasPrivacyPolicy: boolean;
  requiresCookieConsent: boolean;
  gdprApplicable: boolean;
}

export interface VerticalConfig {
  id: string;
  name: string;
  schemaTypes: SchemaType[];
  services: ServiceItem[];
  formFields: FormField[];
  leadLabel: LeadLabel;
  legal: LegalRequirement;
  chatSystemPrompt: string;
  n8nWorkflows: {
    lead: string;
    chat: string;
  };
}
