import React from 'react';
import {
  SearchCheck,
  MessageSquareHeart,
  MapPin,
  Globe,
  Target,
  Sparkles,
  Workflow,
  CheckCircle2,
} from 'lucide-react';
import { SERVICES } from '../data/siteData';
import type { Language } from '../types/content';

interface ServicesSectionProps {
  lang: Language;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  SearchCheck,
  MessageSquareHeart,
  MapPin,
  Globe,
  Target,
  Sparkles,
  Workflow,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang }) => {
  return (
    <section id="services" className="py-20 bg-[#EDE1D1]/45 border-y border-[#B88A60]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B88A60]">
            {lang === 'en' ? 'Comprehensive Clinic Growth' : 'نمو متكامل لعيادتك'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#42291F] mt-2">
            {lang === 'en'
              ? 'Everything Your Dental Practice Needs to Attract & Convert'
              : 'كل ما تحتاجه عيادتك لجذب المرضى وتحويلهم إلى حجوزات'}
          </h2>
          <p className="text-sm sm:text-base text-[#6B5347] mt-3">
            {lang === 'en'
              ? 'From first Google search to confirmed chair-time and 6-month recall—designed specifically for dental clinics.'
              : 'من أول بحث على جوجل وحتى تأكيد الموعد داخل العيادة والمتابعة كل 6 أشهر — مصمم خصيصاً لعيادات الأسنان.'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon] || Sparkles;
            return (
              <div
                key={service.id}
                className="bg-[#F8F3EC] border border-[#B88A60]/30 rounded-2xl p-6 flex flex-col justify-between hover:border-[#B88A60] transition-colors shadow-xs"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#EDE1D1] border border-[#B88A60]/35 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[#42291F]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#42291F] mb-2">
                    {service.title[lang]}
                  </h3>
                  <p className="text-sm text-[#6B5347] leading-relaxed mb-5">
                    {service.description[lang]}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-[#B88A60]/20">
                  {service.deliverables[lang].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#42291F]">
                      <CheckCircle2 className="w-4 h-4 text-[#B88A60] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
