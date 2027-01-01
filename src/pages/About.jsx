import { Link } from 'react-router-dom'
import {
  Award,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Video,
  ArrowRight,
} from 'lucide-react'
import doctor1 from '../assets/doctor-1.jpg'
import CountUpStat from '../components/CountUpStat'
import { contactInfo } from '../data/mockData'

const copy = {
  en: {
    badge: 'Consultant Profile',
    name: 'Dr. Nurjahan (Mukti)',
    credentials: 'MBBS, FCPS (Obs & Gynae) · Laparoscopic Surgeon',
    city: 'Jashore, Bangladesh',
    lead: 'Calm, evidence-based women’s healthcare—combining clinical precision with unhurried personal attention across every stage of life.',
    para1:
      'From early antenatal guidance and safe normal delivery support to high-risk pregnancy management and minimally invasive laparoscopic procedures, every care plan is tailored around clarity, safety, and dignity.',
    para2:
      'Patients in Jashore and across Bangladesh can book chamber serials or reserve an online video consultation (fixed ৳800 via bKash) with transparent schedules and Friday off.',
    highlightsTitle: 'Clinical Focus Areas',
    highlights: [
      'Antenatal care, normal delivery preparation & postnatal recovery',
      'High-risk obstetrics, PCOS, fibroids & hormonal balance',
      'Laparoscopic gynecological surgery & fertility counseling',
    ],
    chambersTitle: 'Chambers & Schedule (Sat – Thu · Friday Off)',
    chamber1: 'Ibn Sina Hospital & Diagnostic Center (10:00 AM – 2:00 PM)',
    chamber2: 'Daratana Hospital & Diagnostic Complex (5:00 PM – 8:00 PM)',
    serialLabel: 'Serial Line',
    whatsappLabel: 'WhatsApp',
    bookVideo: 'Online Serial (৳800)',
    normalDelivery: 'Normal Delivery Registration',
    storiesLink: 'Patient Case Stories',
    imgTag: 'FCPS · Obs & Gynae',
    imgCaption: 'Hover to zoom · Jashore Chambers',
    stats: [
      { value: 20, suffix: '+', label: 'Years Experience' },
      { value: 2, suffix: '', label: 'Chambers in Jashore' },
      { value: 100, suffix: '+', label: 'Complex Surgeries' },
      { value: 800, prefix: '৳', suffix: '', label: 'Video Consultation' },
    ],
  },
  bn: {
    badge: 'কনসালট্যান্ট পরিচিতি',
    name: 'ডাঃ নুরজাহান (মুক্তি)',
    credentials: 'এমবিবিএস, এফসিপিএস (অবস ও গাইনি) · ল্যাপারোস্কোপিক সার্জন',
    city: 'যশোর, বাংলাদেশ',
    lead: 'প্রশান্ত ও প্রমাণভিত্তিক নারী স্বাস্থ্যসেবা—যেখানে আধুনিক চিকিৎসা দক্ষতার সাথে থাকে আন্তরিক সময় ও সম্মান।',
    para1:
      'গর্ভকালীন প্রাথমিক পরামর্শ ও নিরাপদ নরমাল ডেলিভারি সাপোর্ট থেকে শুরু করে হাই-রিস্ক প্রেগন্যান্সি ব্যবস্থাপনা এবং ল্যাপারোস্কোপিক সার্জারি—প্রতিটি পরিকল্পনা সাজানো হয় নিরাপত্তাকে সর্বোচ্চ গুরুত্ব দিয়ে।',
    para2:
      'যশোরের চেম্বারের পাশাপাশি দেশের যেকোনো প্রান্ত থেকে অনলাইন ভিডিও কনসালটেশন (নির্ধারিত ৳৮০০ বিকাশ) বুক করার সুবিধা রয়েছে। শুক্রবার চেম্বার বন্ধ।',
    highlightsTitle: 'মূল চিকিৎসা ক্ষেত্র',
    highlights: [
      'গর্ভকালীন যত্ন, নরমাল ডেলিভারির প্রস্তুতি ও প্রসবোত্তর সেবা',
      'হাই-রিস্ক অবস, পিসিওএস, ফাইব্রয়েড ও হরমোন চিকিৎসা',
      'ল্যাপারোস্কোপিক গাইনি সার্জারি ও ফার্টিলিটি কাউন্সিলিং',
    ],
    chambersTitle: 'চেম্বার ও সময়সূচি (শনি – বৃহস্পতি · শুক্রবার বন্ধ)',
    chamber1: 'ইবনে সিনা হাসপাতাল ও ডায়াগনস্টিক সেন্টার (সকাল ১০:০০ – দুপুর ২:০০)',
    chamber2: 'দড়াটানা হাসপাতাল ও ডায়াগনস্টিক কমপ্লেক্স (বিকাল ৫:০০ – রাত ৮:০০)',
    serialLabel: 'সিরিয়াল নম্বর',
    whatsappLabel: 'হোয়াটসঅ্যাপ',
    bookVideo: 'অনলাইন সিরিয়াল (৳৮০০)',
    normalDelivery: 'নরমাল ডেলিভারি রেজিস্ট্রেশন',
    storiesLink: 'রোগীর কেস স্টাডি',
    imgTag: 'এফসিপিএস · অবস ও গাইনি',
    imgCaption: 'জুম দেখতে হোভার করুন · যশোর চেম্বার',
    stats: [
      { value: 20, suffix: '+', label: 'বছরের অভিজ্ঞতা' },
      { value: 2, suffix: '', label: 'যশোরে চেম্বার' },
      { value: 100, suffix: '+', label: 'জটিল সার্জারি' },
      { value: 800, prefix: '৳', suffix: '', label: 'ভিডিও কনসালটেশন' },
    ],
  },
}

const formatNum = (num, lang) => Number(num).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US')

export default function About({ lang = 'en' }) {
  const activeLang = lang === 'bn' ? 'bn' : 'en'
  const c = copy[activeLang]

  const serialPhone = contactInfo?.serialPhone || '01926-576245'
  const whatsappPhone = contactInfo?.whatsappPhone || '01601874467'
  const telHref = `tel:${serialPhone.replace(/[^0-9+]/g, '')}`

  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      <style>{`
        @keyframes slideInLeft {
          0% { opacity: 0; transform: translateX(-36px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(36px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .about-slide-left {
          animation: slideInLeft 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .about-slide-right {
          animation: slideInRight 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
        }
      `}</style>

      {/* Split Layout: Left Image (Zoom on Hover) + Right Doctor Bio (Slide Animation) */}
      <section className="grid items-center gap-6 rounded-3xl border border-slate-200/85 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-[0_24px_52px_-18px_rgba(14,42,110,0.22)] sm:p-8 md:grid-cols-12">
        {/* Left: Image with Hover Zoom */}
        <div className="about-slide-left md:col-span-5">
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#0e2a6e] to-[#1b439b] shadow-md">
            <img
              src={doctor1}
              alt={c.name}
              className="h-[380px] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110 sm:h-[440px]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1f52]/80 via-transparent to-transparent" />

            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0e2a6e] shadow-sm">
              <Award className="h-3.5 w-3.5 text-[#1b439b]" />
              <span>{c.imgTag}</span>
            </div>

            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 text-white">
              <div>
                <div className="text-sm font-bold">{c.name}</div>
                <div className="text-[11px] text-blue-100">{c.imgCaption}</div>
              </div>
              <ShieldCheck className="h-6 w-6 shrink-0 text-sky-300" />
            </div>
          </div>
        </div>

        {/* Right: Structured Doctor Text */}
        <div className="about-slide-right space-y-5 md:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1b439b]/10 px-3.5 py-1 text-[11px] font-bold text-[#1b439b]">
              <Sparkles className="h-3.5 w-3.5" />
              {c.badge}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-[#1b439b]" />
              {c.city}
            </span>
          </div>

          <div>
            <h1 className="font-serif text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {c.name}
            </h1>
            <p className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-[#1b439b]">
              <Stethoscope className="h-4 w-4 shrink-0" />
              <span>{c.credentials}</span>
            </p>
          </div>

          <p className="text-base leading-relaxed font-medium text-slate-800">{c.lead}</p>
          <p className="text-sm leading-relaxed text-slate-600">{c.para1}</p>
          <p className="text-sm leading-relaxed text-slate-600">{c.para2}</p>

          <div className="rounded-2xl border border-blue-100 bg-[#f5f8ff] p-4">
            <h2 className="text-xs font-bold tracking-wider text-[#0e2a6e] uppercase">
              {c.highlightsTitle}
            </h2>
            <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
              {c.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1b439b] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0f62fe] sm:text-sm"
            >
              <Video className="h-4 w-4" />
              <span>{c.bookVideo}</span>
            </Link>

            <Link
              to="/normal-delivery"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-[#1b439b] hover:text-[#1b439b] sm:text-sm"
            >
              <HeartHandshake className="h-4 w-4 text-[#1b439b]" />
              <span>{c.normalDelivery}</span>
            </Link>

            <Link
              to="/stories"
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-[#0e2a6e] hover:underline sm:text-sm"
            >
              <span>{c.storiesLink}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Auto Count-Up Stats */}
      <section className="grid gap-3 rounded-3xl bg-gradient-to-r from-[#0b225c] via-[#123585] to-[#0e2a6e] p-5 text-white shadow-md sm:grid-cols-2 lg:grid-cols-4">
        {c.stats.map((st) => (
          <div
            key={st.label}
            className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-xs"
          >
            <CountUpStat
              target={st.value}
              prefix={st.prefix || ''}
              suffix={st.suffix || ''}
              formatValue={(val) => formatNum(val, activeLang)}
              className="text-2xl font-extrabold text-sky-300"
            />
            <div className="mt-1 text-xs font-semibold text-blue-100">{st.label}</div>
          </div>
        ))}
      </section>

      {/* Chambers & Direct Contact */}
      <section className="grid gap-5 rounded-3xl border border-slate-200/85 bg-white p-6 shadow-sm md:grid-cols-12 md:items-center">
        <div className="space-y-2 md:col-span-8">
          <h2 className="font-serif text-xl font-bold text-slate-900">{c.chambersTitle}</h2>
          <p className="text-sm text-slate-600">• {c.chamber1}</p>
          <p className="text-sm text-slate-600">• {c.chamber2}</p>
          <p className="pt-1 text-xs text-slate-500">
            {c.serialLabel}: <strong className="text-slate-800">{serialPhone}</strong> ·{' '}
            {c.whatsappLabel}: <strong className="text-slate-800">{whatsappPhone}</strong>
          </p>
        </div>

        <div className="flex md:col-span-4 md:justify-end">
          <a
            href={telHref}
            className="inline-flex items-center gap-2 rounded-2xl border border-blue-200 bg-[#f4f7ff] px-5 py-3 text-sm font-bold text-[#0e2a6e] transition hover:border-[#1b439b]"
          >
            <PhoneCall className="h-4 w-4 text-[#1b439b]" />
            <span>{serialPhone}</span>
          </a>
        </div>
      </section>
    </main>
  )
}
