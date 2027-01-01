import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Award,
  MapPin,
  HeartPulse,
  ShieldCheck,
  Quote,
  Stethoscope,
  AlertTriangle,
} from 'lucide-react'
import { contactInfo } from '../data/mockData'

const copy = {
  en: {
    backTop: 'Back to Home',
    badge: 'Medical Success Story & Case Study',
    title: 'Successful Complex Central Placenta Previa Surgery After 3 Previous C-Sections',
    doctorLine:
      'Dr. Nurjahan (Mukti) — MBBS, FCPS (Obs & Gynae), Laparoscopic Surgeon',
    metaLabels: {
      location: 'Location',
      status: 'Patient Status',
      experience: 'Experience',
    },
    metaValues: {
      location: 'Ibn Sina Hospital, Jashore',
      status: 'Healthy & Stable (Stable)',
      experience: '20+ Years of Successful Surgeries',
    },
    paragraphs: [
      'Last night, Dr. Nurjahan (Mukti) successfully completed a highly delicate surgery with proper preparation, a senior anesthetist, and an expert team. She has been operating and treating patients with great skill and success for over 20 years.',
      "Due to three previous C-sections, the uterus and surrounding tissues were severely adhered. With utmost precision and expertise, she carefully freed them and safely delivered the baby along with the placenta. The patient's physical condition is currently good and stable.",
    ],
    bgTitle: 'Patient Background & Complications',
    bgText:
      'According to hospital sources, 30-year-old Sabina Yasmin was pregnant for the fourth time, with her previous three children born via C-sections. Routine check-ups during this pregnancy identified her condition as 4th gravida with central placenta previa with previous 3 C-sections.',
    riskTitle: 'Central Placenta Previa and Risks',
    riskText:
      'No other doctors were willing to perform the operation in this critical state, which is why the patient was advised to be referred to Dhaka. Central placenta previa is a major pregnancy complication where the placenta implants low in the uterus and completely covers the cervix. Especially with a history of multiple prior C-sections, such pregnancies carry severe risks of massive hemorrhage and life-threatening complications.',
    obsText:
      'Considering the patient’s critical condition and potential risks, Dr. Nurjahan (Mukti) successfully performed the surgery after taking all necessary preparations. The patient has been kept under close observation post-surgery and her condition is reported to be satisfactory.',
    adviceTitle: 'Expert Medical Advice',
    quote:
      '"If placenta previa is present, any abnormal bleeding during pregnancy must be taken very seriously. If such symptoms appear, it is crucial to consult a doctor at the hospital immediately without delay."',
    quoteAuthor: '— Dr. Nurjahan Mukti, MBBS, FCPS (Obs & Gynae)',
    summaryText:
      'According to medical experts, timely diagnosis, planned treatment, necessary preparations, and skilled clinical management in complex conditions like placenta previa play a vital role in ensuring the safety of both mother and child.',
    returnBtn: 'Return to Home Page',
    toggleEn: 'EN',
    toggleBn: 'বাংলা',
  },
  bn: {
    backTop: 'হোমে ফিরুন',
    badge: 'মেডিকেল সাফল্যের গল্প ও কেস স্টাডি',
    title: 'পূর্ববর্তী ৩টি সিজারের পর জটিল সেন্ট্রাল প্লাসেন্টা প্রিভিয়া সার্জারিতে সাফল্য',
    doctorLine:
      'ডাঃ নুরজাহান (মুক্তি) — এমবিবিএস, এফসিপিএস (অবস ও গাইনি), ল্যাপারোস্কোপিক সার্জন',
    metaLabels: {
      location: 'অবস্থান',
      status: 'রোগীর অবস্থা',
      experience: 'অভিজ্ঞতা',
    },
    metaValues: {
      location: 'ইবনে সিনা হাসপাতাল, যশোর',
      status: 'সুস্থ ও স্থিতিশীল (Stable)',
      experience: '২০ বছর ধরে সফল অপারেশন',
    },
    paragraphs: [
      'গত রাতে যথাযথ প্রস্তুতি, সিনিয়র অ্যানেসথেটিস্ট ও অভিজ্ঞ টিমের সহায়তায় ডাঃ নুরজাহান (মুক্তি) অত্যন্ত সংবেদনশীল ও জটিল একটি অস্ত্রোপচার সফলভাবে সম্পন্ন করেছেন। তিনি ২০ বছরেরও বেশি সময় ধরে দক্ষতা ও সাফল্যের সাথে রোগীদের অপারেশন ও চিকিৎসা দিয়ে আসছেন।',
      'আগের তিনটি সিজারের কারণে জরায়ু ও আশপাশের টিস্যুগুলো মারাত্মকভাবে লেগে (adhered) ছিল। সর্বোচ্চ সতর্কতা ও দক্ষতার সাথে সেগুলো ছাড়িয়ে তিনি নিরাপদে সন্তান ও প্লাসেন্টা ডেলিভারি করেন। রোগীর শারীরিক অবস্থা বর্তমানে ভালো ও স্থিতিশীল।',
    ],
    bgTitle: 'রোগীর পটভূমি ও জটিলতা',
    bgText:
      'হাসপাতাল সূত্রে জানা যায়, ৩০ বছর বয়সী সাবিনা ইয়াসমিন চতুর্থবারের মতো গর্ভবতী ছিলেন এবং আগের তিনটি সন্তান সিজারের মাধ্যমে জন্ম নেয়। নিয়মিত চেকআপে তাঁর অবস্থা পূর্ববর্তী ৩টি সিজারসহ সেন্ট্রাল প্লাসেন্টা প্রিভিয়া (4th gravida) হিসেবে শনাক্ত হয়।',
    riskTitle: 'সেন্ট্রাল প্লাসেন্টা প্রিভিয়া ও ঝুঁকি',
    riskText:
      'এই সংকটাপন্ন অবস্থায় অন্য কোনো চিকিৎসক অপারেশনে রাজি না হওয়ায় রোগীকে ঢাকায় রেফার করার পরামর্শ দেওয়া হয়েছিল। সেন্ট্রাল প্লাসেন্টা প্রিভিয়া একটি বড় গর্ভকালীন জটিলতা, যেখানে প্লাসেন্টা জরায়ুর নিচে অবস্থান করে সার্ভিক্স পুরোপুরি ঢেকে রাখে। একাধিক পূর্ববর্তী সিজারের ইতিহাস থাকলে এতে অতিরিক্ত রক্তক্ষরণ ও জীবনহানির ঝুঁকি থাকে।',
    obsText:
      'রোগীর ঝুঁকি ও সংকটাপন্ন অবস্থা বিবেচনায় প্রয়োজনীয় সব প্রস্তুতি নিয়ে ডাঃ নুরজাহান (মুক্তি) সফলভাবে অস্ত্রোপচার সম্পন্ন করেন। অপারেশনের পর রোগীকে নিবিড় পর্যবেক্ষণে রাখা হয়েছে এবং তাঁর অবস্থা সন্তোষজনক।',
    adviceTitle: 'বিশেষজ্ঞ চিকিৎসকের পরামর্শ',
    quote:
      '“প্লাসেন্টা প্রিভিয়া থাকলে গর্ভাবস্থায় যেকোনো অস্বাভাবিক রক্তপাত অত্যন্ত গুরুত্বের সাথে নিতে হবে। এমন লক্ষণ দেখা দিলে দেরি না করে দ্রুত হাসপাতালে চিকিৎসকের শরণাপন্ন হওয়া জরুরি।”',
    quoteAuthor: '— ডা. নূরজাহান মুক্তি, এমবিবিএস, এফসিপিএস (গাইনি এন্ড অবস্)',
    summaryText:
      'চিকিৎসা বিশেষজ্ঞদের মতে, প্লাসেন্টা প্রিভিয়ার মতো জটিল অবস্থায় সময়মতো রোগ নির্ণয়, পরিকল্পিত চিকিৎসা, প্রয়োজনীয় প্রস্তুতি এবং দক্ষ ব্যবস্থাপনা মা ও শিশুর নিরাপত্তা নিশ্চিত করতে গুরুত্বপূর্ণ ভূমিকা রাখে।',
    returnBtn: 'হোম পেজে ফিরুন',
    toggleEn: 'EN',
    toggleBn: 'বাংলা',
  },
}

export default function Stories({ lang: externalLang, setLang: setExternalLang }) {
  const [localLang, setLocalLang] = useState('bn')
  const activeLang = (externalLang ?? localLang) === 'en' ? 'en' : 'bn'
  const t = copy[activeLang]

  const switchLang = (next) => {
    setLocalLang(next)
    if (typeof setExternalLang === 'function') {
      setExternalLang(next)
    }
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0e2a6e] shadow-xs transition hover:-translate-y-0.5 hover:border-[#0e2a6e] hover:bg-blue-50/60"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.backTop}</span>
        </Link>

        <div className="flex items-center rounded-full border border-slate-200 bg-white p-0.5 text-xs font-bold shadow-xs">
          <button
            type="button"
            onClick={() => switchLang('en')}
            className={`rounded-full px-3.5 py-1.5 transition ${
              activeLang === 'en'
                ? 'bg-[#0e2a6e] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.toggleEn}
          </button>
          <button
            type="button"
            onClick={() => switchLang('bn')}
            className={`rounded-full px-3.5 py-1.5 transition ${
              activeLang === 'bn'
                ? 'bg-[#0e2a6e] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.toggleBn}
          </button>
        </div>
      </div>

      {/* Article Card */}
      <article className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_18px_48px_-20px_rgba(14,42,110,0.22)]">
        <div className="bg-gradient-to-r from-[#0b225c] via-[#173f9e] to-[#2563eb] p-6 text-white sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-sky-100">
            <Award className="h-3.5 w-3.5" />
            {t.badge}
          </span>
          <h1 className="mt-3 font-serif text-2xl leading-snug font-bold sm:text-3xl">
            {t.title}
          </h1>
          <p className="mt-2 text-xs font-medium text-blue-100 sm:text-sm">
            {contactInfo?.doctorNameBn ? `${t.doctorLine}` : t.doctorLine}
          </p>
        </div>

        <div className="space-y-7 p-6 sm:p-8">
          {/* Key Highlights */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-blue-100 bg-[#f5f8ff] p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#1b439b] uppercase">
                <MapPin className="h-3.5 w-3.5" />
                <span>{t.metaLabels.location}</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-slate-900">
                {t.metaValues.location}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
                <HeartPulse className="h-3.5 w-3.5" />
                <span>{t.metaLabels.status}</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-slate-900">
                {t.metaValues.status}
              </p>
            </div>

            <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-amber-800 uppercase">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{t.metaLabels.experience}</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-slate-900">
                {t.metaValues.experience}
              </p>
            </div>
          </div>

          {/* Main Story */}
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            {t.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Background */}
          <section className="space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#0e2a6e]">
              <Stethoscope className="h-5 w-5 text-[#1b439b]" />
              <span>{t.bgTitle}</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">{t.bgText}</p>
          </section>

          {/* Risks */}
          <section className="space-y-2.5 rounded-2xl border border-rose-200/80 bg-rose-50/40 p-5">
            <h2 className="flex items-center gap-2 text-lg font-bold text-rose-900">
              <AlertTriangle className="h-5 w-5 text-rose-600" />
              <span>{t.riskTitle}</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">{t.riskText}</p>
            <p className="text-sm leading-relaxed text-slate-700">{t.obsText}</p>
          </section>

          {/* Medical Advice Quote */}
          <blockquote className="rounded-2xl border-l-4 border-[#0e2a6e] bg-[#f4f7ff] p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#0e2a6e] uppercase">
              <Quote className="h-4 w-4" />
              <span>{t.adviceTitle}</span>
            </div>
            <p className="mt-2.5 font-serif text-base leading-relaxed font-medium text-slate-900 sm:text-lg">
              {t.quote}
            </p>
            <footer className="mt-2 text-xs font-bold text-[#1b439b] sm:text-sm">
              {t.quoteAuthor}
            </footer>
          </blockquote>

          <p className="text-sm leading-relaxed text-slate-600">{t.summaryText}</p>

          {/* Bottom Return CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0e2a6e] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1b439b]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t.returnBtn}</span>
            </Link>

            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-[#0e2a6e] hover:text-[#0e2a6e]"
            >
              <span>{activeLang === 'bn' ? 'সিরিয়াল বুক করুন' : 'Book a Serial'}</span>
            </Link>
          </div>
        </div>
      </article>
    </main>
  )
}
