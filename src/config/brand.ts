export const BRAND_CONFIG = {
  /**
   * Central logo reference.
   * Replace `/logo.jpg` in `public/logo.jpg` or update this path to swap the logo everywhere.
   */
  logoSrc: '/logo.jpg',
  name: {
    en: 'OFOQ',
    ar: 'أفق | OFOQ',
  },
  tagline: {
    en: 'Dental Marketing & Clinic Growth',
    ar: 'تسويق عيادات الأسنان ونمو الحجوزات',
  },
  contact: {
    email: 'hello@ofoq.clinic',
    phone: '+20 10 0000 0000',
    whatsapp: 'https://wa.me/201000000000',
    location: {
      en: 'Cairo, Egypt — Serving Clinics Across Egypt',
      ar: 'القاهرة، مصر — نخدم عيادات الأسنان في جميع أنحاء مصر',
    },
  },
} as const;
