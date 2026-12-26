import React, { useState } from 'react';
import { Quote } from 'lucide-react';
import { CASE_STUDIES, TESTIMONIALS } from '../data/siteData';
import type { CaseCategory, Language } from '../types/content';

interface CaseStudiesSectionProps {
  lang: Language;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ lang }) => {
  const [filter, setFilter] = useState<CaseCategory>('all');

  const categories: { id: CaseCategory; label: { en: string; ar: string } }[] = [
    { id: 'all', label: { en: 'All Work', ar: 'جميع النتائج' } },
    { id: 'ads', label: { en: 'Social & Ads', ar: 'الإعلانات والنمو' } },
    { id: 'booking', label: { en: 'Booking Lift', ar: 'تحويل الحجوزات' } },
    { id: 'branding', label: { en: 'Branding & Maps', ar: 'الهوية والخرائط' } },
    { id: 'website', label: { en: 'Clinic Websites', ar: 'مواقع العيادات' } },
  ];

  const filtered =
    filter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === filter);

  return (
    <section id="cases" className="py-20 bg-[#EDE1D1]/45 border-y border-[#B88A60]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B88A60]">
              {lang === 'en' ? 'Demo: Illustrative Numbers' : 'ديمو: أرقام توضيحية'}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#42291F] mt-2">
              {lang === 'en' ? 'Demo Case Studies & Portfolio' : 'قصص نجاح (ديمو) ومعرض الأعمال'}
            </h2>
            <p className="text-sm text-[#6B5347] mt-3 leading-relaxed">
              {lang === 'en'
                ? 'The clinics and numbers below are demo examples that show how the system works. They are not real client results.'
                : 'العيادات والأرقام اللي تحت دي أمثلة ديمو بتوضح النظام بيشتغل إزاي، مش نتايج عملاء حقيقيين.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  filter === cat.id
                    ? 'bg-[#42291F] text-[#F8F3EC]'
                    : 'bg-[#F8F3EC] text-[#42291F] border border-[#B88A60]/35 hover:bg-[#EDE1D1]'
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {filtered.map((cs) => (
            <div
              key={cs.id}
              className="bg-[#F8F3EC] border border-[#B88A60]/30 rounded-2xl p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#B88A60]/20 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#42291F]">{cs.clinicName[lang]}</h3>
                  <p className="text-xs text-[#6B5347]">{cs.location[lang]}</p>
                </div>
                <div className="text-end">
                  <div className="font-display text-3xl font-bold text-[#B88A60]">{cs.metric}</div>
                  <div className="text-[11px] font-medium text-[#6B5347]">{cs.metricLabel[lang]}</div>
                  <div className="text-[10px] uppercase tracking-wider text-[#6B5347]/80 mt-1">
                    {lang === 'en' ? 'Demo figure' : 'رقم ديمو'}
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-bold text-[#42291F]">
                    {lang === 'en' ? 'Challenge: ' : 'التحدي: '}
                  </span>
                  <span className="text-[#6B5347]">{cs.challenge[lang]}</span>
                </div>
                <div>
                  <span className="font-bold text-[#42291F]">
                    {lang === 'en' ? 'Strategy: ' : 'الاستراتيجية: '}
                  </span>
                  <span className="text-[#6B5347]">{cs.strategy[lang]}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#EDE1D1]/65 border border-[#B88A60]/25">
                  <span className="font-bold text-[#42291F]">
                    {lang === 'en' ? 'Outcome: ' : 'النتيجة: '}
                  </span>
                  <span className="text-[#42291F]">{cs.outcome[lang]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#42291F] text-[#F8F3EC] rounded-2xl p-6 sm:p-7 relative"
            >
              <span className="absolute top-5 end-5 text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-md border border-[#B88A60]/60 text-[#B88A60]">
                {lang === 'en' ? 'Demo testimonial' : 'شهادة ديمو'}
              </span>
              <Quote className="w-6 h-6 text-[#B88A60] mb-3 opacity-80" />
              <p className="text-sm sm:text-base text-[#EDE1D1] leading-relaxed mb-4">
                “{t.quote[lang]}”
              </p>
              <div>
                <div className="font-bold text-sm text-[#F8F3EC]">{t.doctorName[lang]}</div>
                <div className="text-xs text-[#B88A60]">{t.role[lang]}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
