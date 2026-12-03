import React from 'react';
import { ArrowRight, ArrowLeft, ShieldCheck, CalendarCheck2, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { Language } from '../types/content';

interface HeroProps {
  lang: Language;
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const highlights = [
    {
      icon: ShieldCheck,
      text: {
        en: '100% Medical-Ethics Compliant',
        ar: 'متوافق تماماً مع أخلاقيات المهنة',
      },
    },
    {
      icon: CalendarCheck2,
      text: {
        en: 'Built for Chair-Time, Not Vanity Likes',
        ar: 'مصمم لملء المواعيد لا لمجرد الإعجابات',
      },
    },
    {
      icon: Sparkles,
      text: {
        en: 'WhatsApp & Reception Conversion Included',
        ar: 'يشمل نظام تحويل الواتساب والاستقبال',
      },
    },
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE1D1] border border-[#B88A60]/40 text-xs font-semibold text-[#42291F]">
              <span className="w-2 h-2 rounded-full bg-[#B88A60]" />
              <span>
                {lang === 'en'
                  ? 'Dental Marketing & Patient Flow Architecture'
                  : 'هندسة تسويق عيادات الأسنان وتدفق المرضى'}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#42291F] leading-[1.12] tracking-tight">
              {lang === 'en'
                ? 'Turn Patient Inquiries Into Calm, Predictable Chair-Time.'
                : 'حوّل استفسارات المرضى إلى مواعيد مؤكدة ونمو مستقر لعيادتك.'}
            </h1>

            <p className="text-base sm:text-lg text-[#6B5347] max-w-2xl leading-relaxed">
              {lang === 'en'
                ? 'We help dental clinics attract high-trust patients, eliminate WhatsApp price-question drop-offs, reduce no-shows, and scale high-value treatments systematically.'
                : 'نساعد عيادات الأسنان على استقطاب مرضى يثقون بكم، ومعالجة تسرب استفسارات الأسعار على واتساب، وتقليل الغياب، وتوسيع العلاجات عالية القيمة.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#42291F] text-[#F8F3EC] text-sm font-semibold hover:bg-[#2E1B14] transition-colors shadow-sm"
              >
                <span>
                  {lang === 'en' ? 'Book a Free Clinic Marketing Audit' : 'احجز تدقيقاً مجانياً لعيادتك'}
                </span>
                <ArrowIcon className="w-4 h-4" />
              </a>

              <a
                href="#tools"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EDE1D1] text-[#42291F] border border-[#B88A60]/45 text-sm font-semibold hover:bg-[#E4D3BE] transition-colors"
              >
                <span>
                  {lang === 'en' ? 'Try Free Clinic Tools' : 'جرّب أدوات العيادة المجانية'}
                </span>
              </a>
            </div>

            <div className="pt-4 grid sm:grid-cols-3 gap-3">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-[#EDE1D1]/55 border border-[#B88A60]/25"
                  >
                    <Icon className="w-4 h-4 text-[#B88A60] shrink-0" />
                    <span className="text-xs font-medium text-[#42291F]">
                      {item.text[lang]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#EDE1D1] border border-[#B88A60]/35 rounded-3xl p-7 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#B88A60]/25 pb-5">
                <BrandLogo lang={lang} size="lg" variant="dark" showTagline />
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#42291F]">
                  {lang === 'en' ? 'The 3-Pillar Clinic Growth System' : 'نظام نمو العيادة ثلاثي الركائز'}
                </h2>

                <div className="space-y-3">
                  {[
                    {
                      step: '01',
                      title: { en: 'Attract High-Intent Patients', ar: 'استقطاب مرضى جادين' },
                      desc: {
                        en: 'Google Maps, Search Ads & doctor-led Reels.',
                        ar: 'خرائط جوجل، إعلانات البحث، وريلز الأطباء.',
                      },
                    },
                    {
                      step: '02',
                      title: { en: 'Convert WhatsApp & Calls', ar: 'تحويل الواتساب والمكالمات' },
                      desc: {
                        en: 'Trust-first price scripts & 24h/2h reminders.',
                        ar: 'سكربتات أسعار احترافية وتذكيرات آلية.',
                      },
                    },
                    {
                      step: '03',
                      title: { en: 'Retain & Reactivate', ar: 'الاحتفاظ بالمرضى واسترجاعهم' },
                      desc: {
                        en: '6-month hygiene recall & treatment follow-up.',
                        ar: 'متابعة التنظيف الدوري وخطط العلاج.',
                      },
                    },
                  ].map((pillar) => (
                    <div
                      key={pillar.step}
                      className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8F3EC] border border-[#B88A60]/20"
                    >
                      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#42291F] text-[#F8F3EC]">
                        {pillar.step}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-[#42291F]">{pillar.title[lang]}</h3>
                        <p className="text-xs text-[#6B5347] mt-0.5">{pillar.desc[lang]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
