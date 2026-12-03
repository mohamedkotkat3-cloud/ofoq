export const BRAND_CONFIG = {
  /**
   * Central logo reference.
   * Replace `/logo.jpg` in `public/logo.jpg` or update this path to swap the logo everywhere.
   */
  logoSrc: '/logo.jpg',
  name: {
    en: 'Dentiva Growth',
    ar: 'دنتيفا جروث',
  },
  tagline: {
    en: 'Dental Marketing & Clinic Growth Systems',
    ar: 'أنظمة تسويق ونمو عيادات الأسنان',
  },
  contact: {
    email: 'hello@dentivagrowth.com',
    phone: '+971 50 482 1930',
    whatsapp: 'https://wa.me/971504821930',
    location: {
      en: 'Dubai & Riyadh — Serving Clinics Worldwide',
      ar: 'دبي والرياض — نخدم عيادات الأسنان في كل مكان',
    },
  },
} as const;
