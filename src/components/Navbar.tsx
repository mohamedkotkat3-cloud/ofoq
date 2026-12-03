import React, { useState } from 'react';
import { Menu, X, Languages } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { Language } from '../types/content';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: { en: 'Services', ar: 'الخدمات' } },
    { href: '#tools', label: { en: 'Free Tools', ar: 'الأدوات المجانية' } },
    { href: '#cases', label: { en: 'Case Studies', ar: 'سابقة الأعمال' } },
    { href: '#packages', label: { en: 'Packages', ar: 'الباقات' } },
    { href: '#journal', label: { en: 'Guides', ar: 'الدليل التوعوي' } },
    { href: '#booking', label: { en: 'Book Audit', ar: 'احجز تقييماً' } },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F8F3EC]/92 backdrop-blur-md border-b border-[#B88A60]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4">
          <a href="#top" className="focus:outline-none">
            <BrandLogo lang={lang} size="md" variant="dark" />
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#42291F]/85 hover:text-[#B88A60] transition-colors"
              >
                {item.label[lang]}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#B88A60]/40 bg-[#EDE1D1]/70 text-xs font-semibold text-[#42291F] hover:bg-[#EDE1D1] transition-colors cursor-pointer"
              aria-label="Toggle language"
            >
              <Languages className="w-4 h-4 text-[#B88A60]" />
              <span>{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>

            <a
              href="#booking"
              className="px-5 py-2.5 rounded-xl bg-[#42291F] text-[#F8F3EC] text-sm font-semibold hover:bg-[#2E1B14] transition-colors shadow-sm"
            >
              {lang === 'en' ? 'Free Clinic Audit' : 'تقييم مجاني للعيادة'}
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-[#B88A60]/40 bg-[#EDE1D1]/70 text-xs font-semibold text-[#42291F]"
            >
              <Languages className="w-3.5 h-3.5 text-[#B88A60]" />
              <span>{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-lg border border-[#B88A60]/30 text-[#42291F] bg-[#EDE1D1]/50"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#B88A60]/20 bg-[#F8F3EC] px-4 py-4 space-y-2">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#42291F] hover:bg-[#EDE1D1]/70"
            >
              {item.label[lang]}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMobileOpen(false)}
            className="block text-center mt-2 px-4 py-3 rounded-xl bg-[#42291F] text-[#F8F3EC] text-sm font-semibold"
          >
            {lang === 'en' ? 'Book Free Clinic Audit' : 'احجز تقييماً مجانياً للعيادة'}
          </a>
        </div>
      )}
    </header>
  );
};
