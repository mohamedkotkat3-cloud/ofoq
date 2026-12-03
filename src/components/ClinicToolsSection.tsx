import React, { useState } from 'react';
import {
  Calculator,
  MessageCircle,
  ClipboardCheck,
  UserCheck,
  Copy,
  Check,
} from 'lucide-react';
import type { Language } from '../types/content';

interface ClinicToolsSectionProps {
  lang: Language;
}

type ToolTab = 'estimator' | 'whatsapp' | 'checklist' | 'persona';

const WHATSAPP_SCRIPTS: Record<
  string,
  { label: { en: string; ar: string }; reply: { en: string; ar: string } }
> = {
  price: {
    label: { en: '"How much is a checkup / implant / filling?"', ar: '"بكم الكشف / الزراعة / الحشوة؟"' },
    reply: {
      en: 'Hello! Thank you for reaching out to us. Because every smile is unique, our specialist first performs a gentle digital exam and X-ray so we can give you an exact, transparent treatment plan with zero surprises. Consultations start at [Price], and we also offer flexible options. Would you prefer a morning or afternoon slot this week?',
      ar: 'أهلاً بك! يسعدنا تواصلك معنا. لأن كل حالة تختلف عن الأخرى، يقوم الطبيب المختص أولاً بفحص رقمي دقيق مع الأشعة لنقدم لك خطة علاجية واضحة وسعراً دقيقاً دون أي مفاجآت. تبدأ الاستشارة من [السعر]. هل تفضل موعداً صباحياً أم مسائياً هذا الأسبوع؟',
    },
  },
  expensive: {
    label: { en: '"That sounds too expensive"', ar: '"السعر مرتفع قليلاً"' },
    reply: {
      en: 'I completely understand—dental care is an important investment. Our fee reflects German/Swiss certified materials, specialist-led care, and a comfort-first experience designed to last for years. If you’d like, we can start with a simple consultation so the doctor can walk you through phased options that fit your budget.',
      ar: 'أتفهمك تماماً، فالعناية بالأسنان استثمار مهم لصحتك. تشمل التكلفة خامات معتمدة عالمياً، ورعاية على يد طبيب مختص، وتجربة مريحة تدوم لسنوات. يمكننا البدء باستشارة بسيطة ليشرح لك الطبيب خيارات التقسيط أو المراحل المناسبة لميزانيتك.',
    },
  },
  confirm: {
    label: { en: 'Booking Confirmation', ar: 'تأكيد الموعد' },
    reply: {
      en: 'Your appointment with Dr. [Name] is confirmed for [Day, Date] at [Time]. Our clinic is located at [Location Pin]. Please arrive 10 minutes early—if anything comes up, just reply here and we’ll gladly reschedule.',
      ar: 'تم تأكيد موعدك مع د. [الاسم] يوم [اليوم] الساعة [الوقت]. موقع العيادة: [الرابط]. نرجو الحضور قبل الموعد بـ 10 دقائق، وفي حال رغبت بتعديل الموعد يسعدنا خدمتك هنا.',
    },
  },
  reminder: {
    label: { en: '24h Appointment Reminder (No-Show Reducer)', ar: 'تذكير قبل 24 ساعة (لتقليل الغياب)' },
    reply: {
      en: 'Warm reminder from [Clinic Name]: we’re looking forward to seeing you tomorrow at [Time] with Dr. [Name]. Please reply with "1" to confirm your visit or let us know if you need a new time.',
      ar: 'تذكير لطيف من [اسم العيادة]: يسعدنا استقبالك غداً الساعة [الوقت] مع د. [الاسم]. يرجى الرد برقم "1" لتأكيد حضورك أو إخبارنا إذا كنت بحاجة لتغيير الموعد.',
    },
  },
};

const CHECKLIST_ITEMS = [
  { en: 'Reply to WhatsApp & Instagram DMs within 5 minutes', ar: 'الرد على رسائل واتساب وإنستغرام خلال 5 دقائق' },
  { en: 'Google Business Profile has 50+ recent reviews (4.7★+)', ar: 'ملف خرائط جوجل يحتوي على 50+ تقييم حديث (4.7★+)' },
  { en: 'Specific treatment pages (Implants, Ortho, Veneers)', ar: 'صفحات مخصصة لكل علاج (زراعة، تقويم، تجميل)' },
  { en: '24h + 2h automated appointment reminders active', ar: 'تفعيل تذكيرات المواعيد قبل 24 ساعة وساعتين' },
  { en: 'Value-first price-objection scripts for reception', ar: 'سكربتات احترافية للاستقبال للرد على أسئلة الأسعار' },
  { en: 'Mobile website loads in under 3 seconds', ar: 'سرعة تحميل الموقع على الجوال أقل من 3 ثوانٍ' },
  { en: 'Clear doctor credentials & warm clinic photos', ar: 'عرض مؤهلات الأطباء وصور حقيقية دافئة للعيادة' },
  { en: '6-month hygiene & checkup recall system', ar: 'نظام متابعة واسترجاع المرضى كل 6 أشهر' },
  { en: 'Ad campaigns target high-intent local patients', ar: 'حملات الإعلانات تستهدف مرضى جادين في النطاق المحلي' },
  { en: 'No-show recovery follow-up within 24 hours', ar: 'متابعة استرجاع المرضى المتغيبين خلال 24 ساعة' },
  { en: 'Monthly tracking of Cost per Booked Appointment', ar: 'قياس شهري لتكلفة الموعد المؤكد (وليس فقط النقرات)' },
];

export const ClinicToolsSection: React.FC<ClinicToolsSectionProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<ToolTab>('estimator');

  // Tool 1: Estimator state
  const [adBudget, setAdBudget] = useState(1500);
  const [caseValue, setCaseValue] = useState(650);
  const [bookingRate, setBookingRate] = useState(35);

  const estimatedInquiries = Math.round(adBudget / 18);
  const bookedAppointments = Math.max(1, Math.round((estimatedInquiries * bookingRate) / 100));
  const costPerBooking = Math.round(adBudget / bookedAppointments);
  const projectedRevenue = bookedAppointments * caseValue;

  // Tool 2: WhatsApp Generator state
  const [scenario, setScenario] = useState<string>('price');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = WHATSAPP_SCRIPTS[scenario].reply[lang];
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  // Tool 3: 11-Point Checklist state
  const [checked, setChecked] = useState<number[]>([0, 1, 5]);
  const toggleCheck = (idx: number) => {
    setChecked((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  // Tool 4: Persona Builder state
  const [treatment, setTreatment] = useState<'implants' | 'ortho' | 'veneers'>('implants');
  const [profile, setProfile] = useState<'busy' | 'anxious'>('busy');

  const personaData = {
    implants: {
      desire: {
        en: 'Permanent, natural-looking teeth that let them eat and smile confidently.',
        ar: 'أسنان ثابتة وطبيعية تمكّنهم من الأكل والابتسام بثقة.',
      },
      fear: {
        en: 'Surgical pain, hidden costs, and long recovery times.',
        ar: 'ألم الجراحة، التكاليف المخفية، وطول فترة التعافي.',
      },
      angle: {
        en: 'Highlight 3D guided painless placement, specialist credentials, and clear phased pricing.',
        ar: 'ركّز على الزراعة الموجهة ثلاثية الأبعاد بدون ألم، وخبرة الطبيب، ووضوح خطة الدفع.',
      },
    },
    ortho: {
      desire: {
        en: 'Straighter teeth without bulky metal brackets disrupting work or social life.',
        ar: 'أسنان متناسقة دون أن يؤثر التقويم المعدني على العمل أو الحياة الاجتماعية.',
      },
      fear: {
        en: 'Treatment taking years or unclear monthly installment terms.',
        ar: 'طول مدة العلاج أو عدم وضوح الأقساط الشهرية.',
      },
      angle: {
        en: 'Showcase clear aligner timelines (6–12 months) and digital smile preview before starting.',
        ar: 'اعرض مدة التقويم الشفاف (6-12 شهراً) ومعاينة النتيجة رقمياً قبل البدء.',
      },
    },
    veneers: {
      desire: {
        en: 'A bright, harmonious smile that still looks natural—not artificial.',
        ar: 'ابتسامة مشرقة ومتناسقة تبدو طبيعية تماماً وليست مصطنعة.',
      },
      fear: {
        en: 'Aggressive tooth shaving and overly white "fake" results.',
        ar: 'برد الأسنان المبالغ فيه أو الحصول على مظهر أبيض مصطنع.',
      },
      angle: {
        en: 'Emphasize minimal-prep conservation, custom shade matching, and trial smile mockups.',
        ar: 'أكد على الحفاظ على بنية السن، واختيار اللون الطبيعي، وتجربة الابتسامة قبل التثبيت.',
      },
    },
  }[treatment];

  const tabs: { id: ToolTab; icon: React.ComponentType<{ className?: string }>; label: { en: string; ar: string } }[] = [
    { id: 'estimator', icon: Calculator, label: { en: 'ROI & Booking Estimator', ar: 'حاسبة العائد والحجوزات' } },
    { id: 'whatsapp', icon: MessageCircle, label: { en: 'WhatsApp Reply Generator', ar: 'مولّد ردود واتساب' } },
    { id: 'checklist', icon: ClipboardCheck, label: { en: '11-Point Clinic Check', ar: 'فحص العيادة (11 نقطة)' } },
    { id: 'persona', icon: UserCheck, label: { en: 'Patient Persona Builder', ar: 'بناء شخصية المريض' } },
  ];

  return (
    <section id="tools" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B88A60]">
            {lang === 'en' ? 'Interactive Clinic Toolkit' : 'مجموعة أدوات تفاعلية للعيادة'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#42291F] mt-2">
            {lang === 'en' ? 'Free Dental Growth Tools' : 'أدوات مجانية لنمو عيادات الأسنان'}
          </h2>
          <p className="text-sm sm:text-base text-[#6B5347] mt-2">
            {lang === 'en'
              ? 'Test your clinic’s numbers, generate trust-building WhatsApp replies, and audit your patient funnel in seconds.'
              : 'احسب عائد إعلاناتك، وأنشئ ردود واتساب احترافية، وافحص تسرب المرضى في ثوانٍ.'}
          </p>
        </div>

        {/* Tool Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#42291F] text-[#F8F3EC] shadow-sm'
                    : 'bg-[#EDE1D1]/70 text-[#42291F] border border-[#B88A60]/35 hover:bg-[#EDE1D1]'
                }`}
              >
                <Icon className="w-4 h-4 text-[#B88A60]" />
                <span>{tab.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Tool Panel */}
        <div className="bg-[#EDE1D1]/65 border border-[#B88A60]/40 rounded-3xl p-6 sm:p-9">
          {activeTab === 'estimator' && (
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span>{lang === 'en' ? 'Monthly Ad Budget' : 'ميزانية الإعلانات الشهرية'}</span>
                    <span className="font-bold text-[#8C6239] dark:text-[#E5B88B]">${adBudget.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={25}
                    max={10000}
                    step={5}
                    value={adBudget}
                    onChange={(e) => setAdBudget(Number(e.target.value))}
                    className="w-full cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span>{lang === 'en' ? 'Average Case Value' : 'متوسط قيمة الحالة العلاجية'}</span>
                    <span className="font-bold text-[#8C6239] dark:text-[#E5B88B]">${caseValue.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={150}
                    max={3500}
                    step={50}
                    value={caseValue}
                    onChange={(e) => setCaseValue(Number(e.target.value))}
                    className="w-full cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span>{lang === 'en' ? 'Inquiry-to-Booking Rate' : 'معدل تحويل الاستفسار إلى موعد'}</span>
                    <span className="font-bold text-[#8C6239] dark:text-[#E5B88B]">{bookingRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={70}
                    step={5}
                    value={bookingRate}
                    onChange={(e) => setBookingRate(Number(e.target.value))}
                    className="w-full cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                {[
                  { label: { en: 'Est. Inquiries', ar: 'الاستفسارات المتوقعة' }, value: estimatedInquiries },
                  { label: { en: 'Booked Patients', ar: 'المواعيد المؤكدة' }, value: bookedAppointments },
                  { label: { en: 'Cost / Booking', ar: 'تكلفة الحجز الواحد' }, value: `$${costPerBooking}` },
                  { label: { en: 'Projected Return', ar: 'العائد المتوقع' }, value: `$${projectedRevenue.toLocaleString()}` },
                ].map((stat, i) => (
                  <div key={i} className="bg-[#F8F3EC] dark:bg-[#261812] border border-[#B88A60]/30 rounded-2xl p-4 text-center">
                    <div className="font-display text-2xl sm:text-3xl font-bold text-[#42291F] dark:text-[#F8F3EC]">{stat.value}</div>
                    <div className="text-xs text-[#6B5347] dark:text-[#CBB8A6] mt-1">{stat.label[lang]}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'whatsapp' && (
            <div className="space-y-5 max-w-3xl mx-auto">
              <div className="grid sm:grid-cols-2 gap-3">
                {Object.entries(WHATSAPP_SCRIPTS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setScenario(key)}
                    className={`p-3.5 rounded-xl text-start text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      scenario === key
                        ? 'bg-[#42291F] text-[#F8F3EC] border-[#42291F]'
                        : 'bg-[#F8F3EC] text-[#42291F] border-[#B88A60]/30 hover:bg-[#EDE1D1]'
                    }`}
                  >
                    {item.label[lang]}
                  </button>
                ))}
              </div>

              <div className="bg-[#F8F3EC] border border-[#B88A60]/35 rounded-2xl p-5 space-y-4">
                <p className="text-sm text-[#42291F] leading-relaxed">
                  {WHATSAPP_SCRIPTS[scenario].reply[lang]}
                </p>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#42291F] text-[#F8F3EC] text-xs font-semibold cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#B88A60]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>
                    {copied
                      ? lang === 'en'
                        ? 'Copied!'
                        : 'تم النسخ!'
                      : lang === 'en'
                      ? 'Copy Reply'
                      : 'نسخ الرد'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'checklist' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F8F3EC] border border-[#B88A60]/30 rounded-2xl p-5">
                <div>
                  <div className="text-xs font-bold uppercase text-[#B88A60]">
                    {lang === 'en' ? 'Clinic Readiness Score' : 'درجة جاهزية العيادة'}
                  </div>
                  <div className="font-display text-3xl font-bold text-[#42291F] dark:text-[#F8F3EC]">
                    {checked.length} / {CHECKLIST_ITEMS.length}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#6B5347] max-w-md">
                  {checked.length >= 8
                    ? lang === 'en'
                      ? 'Strong foundation! Focus on scaling high-intent search & recall.'
                      : 'أساس قوي! ركّز الآن على توسيع إعلانات البحث واسترجاع المرضى.'
                    : lang === 'en'
                    ? 'You have key conversion leaks—fixing unchecked items can lift bookings by 30–50%.'
                    : 'لديك نقاط تسرب واضحة — معالجة العناصر غير المحددة قد ترفع حجوزاتك 30-50%.'}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {CHECKLIST_ITEMS.map((item, idx) => {
                  const isChecked = checked.includes(idx);
                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        isChecked
                          ? 'bg-[#F8F3EC] border-[#B88A60]'
                          : 'bg-[#F8F3EC]/60 border-[#B88A60]/25'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleCheck(idx)}
                        className="mt-1 accent-[#42291F]"
                      />
                      <span className="text-xs sm:text-sm text-[#42291F]">{item[lang]}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'persona' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#42291F] mb-2">
                    {lang === 'en' ? 'Treatment Focus' : 'العلاج المستهدف'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'implants', label: { en: 'Dental Implants', ar: 'زراعة الأسنان' } },
                      { id: 'ortho', label: { en: 'Clear Aligners', ar: 'التقويم الشفاف' } },
                      { id: 'veneers', label: { en: 'Natural Veneers', ar: 'الفينير الطبيعي' } },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTreatment(t.id as 'implants' | 'ortho' | 'veneers')}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                          treatment === t.id
                            ? 'bg-[#42291F] text-[#F8F3EC]'
                            : 'bg-[#F8F3EC] text-[#42291F] border border-[#B88A60]/30'
                        }`}
                      >
                        {t.label[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#42291F] mb-2">
                    {lang === 'en' ? 'Patient Profile' : 'ملف المريض'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'busy', label: { en: 'Busy Professional', ar: 'موظف مشغول' } },
                      { id: 'anxious', label: { en: 'Dental-Anxious Patient', ar: 'مريض متخوف من الألم' } },
                    ].map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setProfile(p.id as 'busy' | 'anxious')}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                          profile === p.id
                            ? 'bg-[#42291F] text-[#F8F3EC]'
                            : 'bg-[#F8F3EC] text-[#42291F] border border-[#B88A60]/30'
                        }`}
                      >
                        {p.label[lang]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#F8F3EC] border border-[#B88A60]/35 rounded-2xl p-6 space-y-3 text-sm">
                <div className="text-xs font-bold uppercase text-[#B88A60]">
                  {lang === 'en' ? 'Generated Patient Persona' : 'بطاقة شخصية المريض'}
                </div>
                <p>
                  <strong className="text-[#42291F]">
                    {lang === 'en' ? 'Core Desire: ' : 'الرغبة الأساسية: '}
                  </strong>
                  <span className="text-[#6B5347]">{personaData.desire[lang]}</span>
                </p>
                <p>
                  <strong className="text-[#42291F]">
                    {lang === 'en' ? 'Primary Fear: ' : 'القلق الرئيسي: '}
                  </strong>
                  <span className="text-[#6B5347]">{personaData.fear[lang]}</span>
                </p>
                <p className="p-3 rounded-xl bg-[#EDE1D1]/70">
                  <strong className="text-[#42291F]">
                    {lang === 'en' ? 'Messaging Angle: ' : 'زاوية الرسالة التسويقية: '}
                  </strong>
                  <span className="text-[#42291F]">
                    {personaData.angle[lang]}{' '}
                    {profile === 'anxious'
                      ? lang === 'en'
                        ? '(Emphasize gentle, unhurried care.)'
                        : '(ركّز على الهدوء والرعاية الخالية من التوتر.)'
                      : lang === 'en'
                      ? '(Emphasize fast, on-time appointments.)'
                      : '(ركّز على سرعة المواعيد والالتزام بالوقت.)'}
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
