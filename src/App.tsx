import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ClinicToolsSection } from './components/ClinicToolsSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { PackagesSection } from './components/PackagesSection';
import { JournalSection } from './components/JournalSection';
import { BookingAndFaqSection } from './components/BookingAndFaqSection';
import { Footer } from './components/Footer';
import type { Language } from './types/content';

export function App() {
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EC] text-[#42291F]">
      <Navbar lang={lang} onToggleLang={toggleLang} />
      <main className="flex-1">
        <Hero lang={lang} />
        <ServicesSection lang={lang} />
        <ClinicToolsSection lang={lang} />
        <CaseStudiesSection lang={lang} />
        <PackagesSection lang={lang} />
        <JournalSection lang={lang} />
        <BookingAndFaqSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}

export default App;
