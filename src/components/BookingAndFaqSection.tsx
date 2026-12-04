import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Send } from 'lucide-react';
import { FAQS } from '../data/siteData';
import type { Language } from '../types/content';

interface BookingAndFaqSectionProps {
  lang: Language;
}

export const BookingAndFaqSection: React.FC<BookingAndFaqSectionProps> = ({ lang }) => {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].id);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    clinicName: '',
    city: '',
    whatsapp: '',
    email: '',
    goal: 'audit',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.clinicName.trim() || !form.whatsapp.trim()) return;
    const msg =
      lang === 'ar'
        ? `مرحباً، أرغب في طلب الخدمة التسويقية للعيادة:\n• الاسم: ${form.name}\n• اسم العيادة: ${form.clinicName}\n• المدينة / المنطقة: ${form.city || 'غير محدد'}\n• رقم الواتساب / الهاتف: ${form.whatsapp}\n• البريد الإلكتروني: ${form.email || 'غير محدد'}\n• الهدف / الخدمة المطلوبة: ${form.goal}`
        : `Hello, I would like to request the marketing service for my clinic:\n• Name: ${form.name}\n• Clinic: ${form.clinicName}\n• City / Region: ${form.city || 'N/A'}\n• WhatsApp / Phone: ${form.whatsapp}\n• Email: ${form.email || 'N/A'}\n• Goal / Service: ${form.goal}`;
    window.open(`https://wa.me/201012620632?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Booking / Audit Form */}
          <div className="lg:col-span-7 bg-[#EDE1D1] border border-[#B88A60]/40 rounded-3xl p-7 sm:p-9">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B88A60]">
              {lang === 'en' ? 'Free 1-on-1 Consultation' : 'استشارة مجانية مباشرة (1 إلى 1)'}
            </span>
            <h2 className="font-display text-3xl font-bold text-[#42291F] mt-1.5 mb-2">
              {lang === 'en'
                ? 'Book Your Free Clinic Marketing Audit'
                : 'احجز تقييمك التسويقي المجاني للعيادة'}
            </h2>
            <p className="text-sm text-[#6B5347] mb-6">
              {lang === 'en'
                ? 'Share your clinic details below. We’ll review your Google Maps, website, and booking flow and send a personalized 90-day roadmap.'
                : 'أدخل بيانات عيادتك وسنراجع حضورك على خرائط جوجل والموقع وتدفق الحجز ونرسل لك خطة عمل مخصصة.'}
            </p>

            {submitted ? (
              <div className="bg-[#F8F3EC] border border-[#B88A60]/40 rounded-2xl p-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#B88A60] mx-auto" />
                <h3 className="font-display text-2xl font-bold text-[#42291F]">
                  {lang === 'en' ? 'Audit Request Received!' : 'تم استلام طلب التدقيق بنجاح!'}
                </h3>
                <p className="text-sm text-[#6B5347] max-w-md mx-auto">
                  {lang === 'en'
                    ? `Thank you, ${form.name}. Our dental growth team will reach out to ${form.clinicName} via WhatsApp (${form.whatsapp}) within 24 hours.`
                    : `شكراً لك ${form.name}. سيتواصل فريقنا مع ${form.clinicName} عبر واتساب (${form.whatsapp}) خلال 24 ساعة.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', clinicName: '', city: '', whatsapp: '', email: '', goal: 'audit' });
                  }}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-[#42291F] text-[#F8F3EC] text-xs font-semibold cursor-pointer"
                >
                  {lang === 'en' ? 'Submit Another Request' : 'إرسال طلب آخر'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#42291F] mb-1.5">
                      {lang === 'en' ? 'Your Name *' : 'اسمك *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={lang === 'en' ? 'Dr. Sarah Ahmed' : 'د. سارة أحمد'}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8F3EC] border border-[#B88A60]/35 text-sm text-[#42291F] focus:outline-none focus:border-[#42291F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#42291F] mb-1.5">
                      {lang === 'en' ? 'Clinic Name *' : 'اسم العيادة *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.clinicName}
                      onChange={(e) => setForm({ ...form, clinicName: e.target.value })}
                      placeholder={lang === 'en' ? 'Noor Dental Studio' : 'عيادة نور للأسنان'}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8F3EC] border border-[#B88A60]/35 text-sm text-[#42291F] focus:outline-none focus:border-[#42291F]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#42291F] mb-1.5">
                      {lang === 'en' ? 'City / Region' : 'المدينة / المنطقة'}
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder={lang === 'en' ? 'Cairo, Alexandria, Giza...' : 'القاهرة، الإسكندرية، الجيزة، الدلتا...'}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8F3EC] border border-[#B88A60]/35 text-sm text-[#42291F] focus:outline-none focus:border-[#42291F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#42291F] mb-1.5">
                      {lang === 'en' ? 'WhatsApp / Phone *' : 'رقم واتساب / الهاتف *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.whatsapp}
                      onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                      placeholder={lang === 'en' ? '+971 50 000 0000' : '+20 10 0000 0000'}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8F3EC] border border-[#B88A60]/35 text-sm text-[#42291F] focus:outline-none focus:border-[#42291F]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#42291F] mb-1.5">
                      {lang === 'en' ? 'Email Address' : 'البريد الإلكتروني'}
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="doctor@clinic.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8F3EC] border border-[#B88A60]/35 text-sm text-[#42291F] focus:outline-none focus:border-[#42291F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#42291F] mb-1.5">
                      {lang === 'en' ? 'Main Goal / Service Needed' : 'الهدف الرئيسي / الخدمة المطلوبة'}
                    </label>
                    <select
                      value={form.goal}
                      onChange={(e) => setForm({ ...form, goal: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8F3EC] border border-[#B88A60]/35 text-sm text-[#42291F] focus:outline-none focus:border-[#42291F]"
                    >
                      <option value="audit">
                        {lang === 'en' ? 'Full Clinic Marketing Audit' : 'تدقيق شامل لتسويق العيادة'}
                      </option>
                      <option value="ads">
                        {lang === 'en' ? 'More Implant / Ortho Patients (Ads)' : 'زيادة مرضى الزراعة والتقويم (إعلانات)'}
                      </option>
                      <option value="whatsapp">
                        {lang === 'en' ? 'WhatsApp Booking & No-Show System' : 'نظام حجز واتساب وتقليل الغياب'}
                      </option>
                      <option value="website">
                        {lang === 'en' ? 'Clinic Website & Google Maps' : 'موقع العيادة وخرائط جوجل'}
                      </option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#42291F] text-[#F8F3EC] text-sm font-semibold hover:bg-[#2E1B14] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {lang === 'en' ? 'Request Marketing Service' : 'طلب الخدمة التسويقية'}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Accordion FAQ */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B88A60]">
              {lang === 'en' ? 'Common Questions' : 'الأسئلة الشائعة'}
            </span>
            <h3 className="font-display text-3xl font-bold text-[#42291F]">
              {lang === 'en' ? 'Frequently Asked Questions' : 'إجابات لأكثر الأسئلة تكراراً'}
            </h3>

            <div className="space-y-3 pt-2">
              {FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-[#EDE1D1]/55 border border-[#B88A60]/30 rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      className="w-full px-5 py-4 text-start flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="text-sm font-bold text-[#42291F]">
                        {faq.question[lang]}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#B88A60] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-[#6B5347] leading-relaxed border-t border-[#B88A60]/15 pt-3">
                        {faq.answer[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
