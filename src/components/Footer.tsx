import React, { useState } from 'react';
import { Mail, Phone, MapPin, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND_CONFIG } from '../config/brand';
import type { Language } from '../types/content';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const [policyOpen, setPolicyOpen] = useState(false);

  return (
    <footer className="bg-[#42291F] text-[#F8F3EC] pt-14 pb-8 border-t border-[#B88A60]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 pb-10 border-b border-[#B88A60]/25">
          <div className="md:col-span-2 space-y-4">
            <BrandLogo lang={lang} size="md" variant="light" showTagline />
            <p className="text-xs sm:text-sm text-[#EDE1D1]/80 max-w-md leading-relaxed">
              {lang === 'en'
                ? 'Helping dental clinics build patient trust, convert WhatsApp inquiries into booked appointments, and grow sustainably.'
                : 'نساعد عيادات الأسنان على بناء ثقة المرضى، وتحويل استفسارات واتساب إلى مواعيد مؤكدة، والنمو بشكل مستدام.'}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#B88A60]">
              {lang === 'en' ? 'Navigation' : 'أقسام الموقع'}
            </h4>
            <ul className="space-y-2 text-xs text-[#EDE1D1]/85">
              <li><a href="#services" className="hover:text-[#B88A60]">{lang === 'en' ? 'Services' : 'الخدمات'}</a></li>
              <li><a href="#tools" className="hover:text-[#B88A60]">{lang === 'en' ? 'Free Tools' : 'الأدوات المجانية'}</a></li>
              <li><a href="#cases" className="hover:text-[#B88A60]">{lang === 'en' ? 'Case Studies' : 'سابقة الأعمال'}</a></li>
              <li><a href="#packages" className="hover:text-[#B88A60]">{lang === 'en' ? 'Packages' : 'الباقات'}</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#B88A60]">
              {lang === 'en' ? 'Contact' : 'تواصل معنا'}
            </h4>
            <ul className="space-y-2.5 text-xs text-[#EDE1D1]/85">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#B88A60]" />
                <span>{BRAND_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#B88A60]" />
                <span dir="ltr">{BRAND_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B88A60]" />
                <span>{BRAND_CONFIG.contact.location[lang]}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EDE1D1]/70">
          <span>
            © {new Date().getFullYear()} {BRAND_CONFIG.name[lang]}.{' '}
            {lang === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
          </span>
          <button
            type="button"
            onClick={() => setPolicyOpen(true)}
            className="hover:text-[#B88A60] underline underline-offset-4 cursor-pointer"
          >
            {lang === 'en' ? 'Privacy & Medical Advertising Compliant' : 'سياسة الخصوصية والالتزام بضوابط الإعلان الطبي'}
          </button>
        </div>
      </div>

      {policyOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#F8F3EC] text-[#42291F] max-w-lg w-full rounded-2xl p-6 space-y-4 border border-[#B88A60]/40">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">
                {lang === 'en' ? 'Privacy & Medical Advertising Compliant' : 'سياسة الخصوصية والالتزام بضوابط الإعلان الطبي'}
              </h3>
              <button
                type="button"
                onClick={() => setPolicyOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#EDE1D1] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-[#6B5347] leading-relaxed">
              {lang === 'en'
                ? 'All clinic audit submissions are kept strictly confidential. We never expose internal doctor schedules or patient records, and all marketing campaigns adhere to ethical healthcare advertising standards.'
                : 'جميع بيانات تدقيق العيادات سرية تماماً. لا نكشف أبداً عن جداول الأطباء أو سجلات المرضى، وتلتزم جميع حملاتنا التسويقية بمعايير الإعلان الطبي الأخلاقي.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
