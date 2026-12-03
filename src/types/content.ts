export type Language = 'en' | 'ar';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: BilingualText;
  description: BilingualText;
  deliverables: {
    en: string[];
    ar: string[];
  };
}

export type CaseCategory = 'all' | 'ads' | 'booking' | 'branding' | 'website';

export interface CaseStudy {
  id: string;
  category: Exclude<CaseCategory, 'all'>;
  clinicName: BilingualText;
  location: BilingualText;
  metric: string;
  metricLabel: BilingualText;
  challenge: BilingualText;
  strategy: BilingualText;
  outcome: BilingualText;
}

export interface Testimonial {
  id: string;
  doctorName: BilingualText;
  role: BilingualText;
  quote: BilingualText;
}

export interface PackageTier {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  price: BilingualText;
  period: BilingualText;
  highlighted?: boolean;
  badge?: BilingualText;
  features: {
    en: string[];
    ar: string[];
  };
  note: BilingualText;
}

export interface JournalArticle {
  id: string;
  tag: BilingualText;
  readTime: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  keyTakeaways: {
    en: string[];
    ar: string[];
  };
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}
