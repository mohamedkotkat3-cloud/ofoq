import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/siteData';
import type { Language } from '../types/content';

interface JournalSectionProps {
  lang: Language;
}

export const JournalSection: React.FC<JournalSectionProps> = ({ lang }) => {
  const [expandedId, setExpandedId] = useState<string | null>(JOURNAL_ARTICLES[0].id);

  return (
    <section id="journal" className="py-20 bg-[#EDE1D1]/45 border-y border-[#B88A60]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B88A60]">
            {lang === 'en' ? 'Clinic Growth Playbook' : 'دليل نمو العيادات'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#42291F] mt-2">
            {lang === 'en'
              ? 'Educational Guides & Internal Patient Flow'
              : 'الأدلة التعليمية ونظام تدفق المرضى الداخلي'}
          </h2>
          <p className="text-sm sm:text-base text-[#6B5347] mt-3">
            {lang === 'en'
              ? 'Practical playbooks on Local SEO, Patient Recall, and why ads alone fail without strong reception & objection handling.'
              : 'أدلة عملية حول السيو المحلي واسترجاع المرضى، ولماذا لا تكفي الإعلانات وحدها بدون استقبال قوي.'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {JOURNAL_ARTICLES.map((article) => {
            const isOpen = expandedId === article.id;
            return (
              <article
                key={article.id}
                className="bg-[#F8F3EC] border border-[#B88A60]/30 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-[#EDE1D1] text-[#42291F] font-semibold">
                      {article.tag[lang]}
                    </span>
                    <span className="text-[#6B5347]">{article.readTime[lang]}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#42291F] mb-2 leading-snug">
                    {article.title[lang]}
                  </h3>
                  <p className="text-sm text-[#6B5347] leading-relaxed mb-4">
                    {article.summary[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#B88A60]/20">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : article.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#42291F] hover:text-[#B88A60] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#B88A60]" />
                    <span>
                      {isOpen
                        ? lang === 'en'
                          ? 'Hide Key Takeaways'
                          : 'إخفاء النقاط الرئيسية'
                        : lang === 'en'
                        ? 'Read Key Takeaways'
                        : 'اقرأ النقاط الرئيسية'}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {isOpen && (
                    <ul className="mt-3 space-y-2 text-xs text-[#42291F] bg-[#EDE1D1]/55 p-3.5 rounded-xl">
                      {article.keyTakeaways[lang].map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#B88A60] font-bold">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
