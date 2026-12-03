import React from 'react';
import { Check } from 'lucide-react';
import { PACKAGES } from '../data/siteData';
import type { Language } from '../types/content';

interface PackagesSectionProps {
  lang: Language;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ lang }) => {
  return (
    <section id="packages" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B88A60]">
            {lang === 'en' ? 'Transparent Growth Tiers' : 'باقات نمو واضحة وشفافة'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#42291F] mt-2">
            {lang === 'en' ? 'Packages & Clinic Systems' : 'الباقات وأنظمة النمو'}
          </h2>
          <p className="text-sm sm:text-base text-[#6B5347] mt-3">
            {lang === 'en'
              ? 'Clear deliverables, zero hidden markups—direct ad spend always stays in your own Meta & Google accounts.'
              : 'مخرجات واضحة دون رسوم خفية — ميزانية الإعلانات تبقى دائماً في حسابات عيادتك الخاصة.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-7 flex flex-col justify-between border transition-shadow ${
                pkg.highlighted
                  ? 'bg-[#42291F] text-[#F8F3EC] border-[#B88A60] shadow-lg'
                  : 'bg-[#EDE1D1]/60 text-[#42291F] border-[#B88A60]/35'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-display text-2xl font-bold">{pkg.name[lang]}</h3>
                  {pkg.badge && (
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#B88A60] text-[#F8F3EC]">
                      {pkg.badge[lang]}
                    </span>
                  )}
                </div>

                <p
                  className={`text-xs leading-relaxed mb-6 ${
                    pkg.highlighted ? 'text-[#EDE1D1]/85' : 'text-[#6B5347]'
                  }`}
                >
                  {pkg.subtitle[lang]}
                </p>

                <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-[#B88A60]/25">
                  <span className="font-display text-4xl font-bold">{pkg.price[lang]}</span>
                  <span
                    className={`text-xs ${
                      pkg.highlighted ? 'text-[#EDE1D1]/75' : 'text-[#6B5347]'
                    }`}
                  >
                    {pkg.period[lang]}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features[lang].map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm">
                      <Check className="w-4 h-4 text-[#B88A60] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <a
                  href="#booking"
                  className={`block text-center py-3 px-5 rounded-xl text-sm font-semibold transition-colors ${
                    pkg.highlighted
                      ? 'bg-[#B88A60] text-[#F8F3EC] hover:bg-[#a67950]'
                      : 'bg-[#42291F] text-[#F8F3EC] hover:bg-[#2E1B14]'
                  }`}
                >
                  {lang === 'en' ? 'Request This Tier' : 'اطلب هذه الباقة'}
                </a>
                <p
                  className={`text-[11px] text-center ${
                    pkg.highlighted ? 'text-[#EDE1D1]/70' : 'text-[#6B5347]'
                  }`}
                >
                  {pkg.note[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
