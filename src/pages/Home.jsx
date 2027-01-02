import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  Video,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Award,
  Stethoscope,
  Baby,
  Activity,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
  Quote,
  HelpCircle,
  Clock,
  CalendarCheck,
  FileText,
  Lock,
} from 'lucide-react'

import ChambersSection from '../components/ChambersSection'
import VideoConsultationSection from '../components/VideoConsultationSection'
import CountUpStat from '../components/CountUpStat'
import { contactInfo, uiText } from '../data/mockData'
import doctor1 from '../assets/doctor-1.jpg'

const heroSlides = [
  {
    id: 1,
    image: doctor1,
    fallbackLabel: 'NM',
    tag: { en: 'Consultant Gynecologist', bn: 'কনসালট্যান্ট গাইনোকোলজিস্ট' },
    caption: {
      en: 'MBBS, FCPS (Obs & Gynae) - Jashore',
      bn: 'এমবিবিএস, এফসিপিএস (অবস ও গাইনি) - যশোর',
    },
    statTitle: { en: 'FCPS', bn: 'এফসিপিএস' },
    statSub: { en: 'Obs & Gynae', bn: 'অবস ও গাইনি' },
  },
  {
    id: 2,
    image: '/doctor-2.jpg',
    fallbackLabel: '01',
    tag: { en: 'Laparoscopic Surgeon', bn: 'ল্যাপারোস্কোপিক সার্জন' },
    caption: {
      en: 'Evidence-Based Maternity & Fertility Care',
      bn: 'মাতৃত্ব ও ফার্টিলিটি চিকিৎসায় আধুনিক সেবা',
    },
    statTitle: { en: 'Sat - Thu', bn: 'শনি - বৃহস্পতি' },
    statSub: { en: '10 AM - 8 PM', bn: 'সকাল ১০টা - রাত ৮টা' },
  },
  {
    id: 3,
    image: '/doctor-3.jpg',
    fallbackLabel: '02',
    tag: { en: 'Normal Delivery Care', bn: 'নরমাল ডেলিভারি সাপোর্ট' },
    caption: {
      en: 'House-68, Jail Road, Daratana, Ghop, Jashore',
      bn: 'হাউজ-৬৮, জেল রোড, দড়াটানা, ঘোপ, যশোর',
    },
    statTitle: { en: '2 Chambers', bn: '২টি চেম্বার' },
    statSub: { en: 'Jashore', bn: 'যশোর' },
  },
]

const credentialStrip = [
  {
    value: 20,
    suffix: '+',
    title: { en: 'Years Experience', bn: 'বছরের অভিজ্ঞতা' },
    sub: { en: 'Obs, Gynae & Surgery', bn: 'অবস, গাইনি ও সার্জারি' },
  },
  {
    value: 2,
    suffix: '',
    title: { en: 'Chambers in Jashore', bn: 'যশোরে চেম্বার' },
    sub: { en: 'Ibn Sina & Daratana', bn: 'ইবনে সিনা ও দড়াটানা' },
  },
  {
    value: 100,
    suffix: '+',
    title: { en: 'Complex Surgeries', bn: 'জটিল সার্জারি' },
    sub: { en: 'Anesthetist & OT Care', bn: 'অ্যানেসথেটিস্ট ও ওটি সেবা' },
  },
  {
    value: 800,
    prefix: '৳',
    suffix: '',
    title: { en: 'Online Serial Fee', bn: 'অনলাইন সিরিয়াল ফি' },
    sub: { en: 'bKash & Portal Ready', bn: 'বিকাশ ও পোর্টাল সুবিধা' },
  },
]

const serviceHubCards = [
  {
    to: '/book',
    icon: CalendarCheck,
    badge: { en: 'Chamber & ৳800 Video', bn: 'চেম্বার ও ৳৮০০ ভিডিও' },
    title: { en: 'Appointments', bn: 'অ্যাপয়েন্টমেন্ট' },
    desc: {
      en: 'Book Jashore chamber serials or online video consultations with bKash confirmation.',
      bn: 'বিকাশ নিশ্চিতকরণসহ যশোর চেম্বার সিরিয়াল বা অনলাইন ভিডিও পরামর্শ বুক করুন।',
    },
    cta: { en: 'Book Serial', bn: 'সিরিয়াল বুক করুন' },
    iconWrap: 'bg-blue-50 text-[#0e2a6e] md:group-hover:bg-[#0e2a6e] md:group-hover:text-white',
    badgeClass: 'bg-blue-50/90 text-[#0e2a6e]',
  },
  {
    to: '/normal-delivery',
    icon: HeartHandshake,
    badge: { en: 'Maternity Project', bn: 'মাতৃত্ব প্রকল্প' },
    title: { en: 'Normal Delivery', bn: 'নরমাল ডেলিভারি' },
    desc: {
      en: 'Register for safe normal delivery guidance, antenatal care, and follow-up support.',
      bn: 'নিরাপদ নরমাল ডেলিভারি গাইডেন্স, গর্ভকালীন যত্ন ও ফলো-আপে রেজিস্ট্রেশন করুন।',
    },
    cta: { en: 'Register Now', bn: 'রেজিস্ট্রেশন করুন' },
    iconWrap: 'bg-emerald-50 text-emerald-700 md:group-hover:bg-emerald-600 md:group-hover:text-white',
    badgeClass: 'bg-emerald-50 text-emerald-700',
  },
  {
    to: '/portal',
    icon: FileText,
    badge: { en: 'Records & Follow-up', bn: 'রেকর্ড ও ফলো-আপ' },
    title: { en: 'Patient Portal', bn: 'পেশেন্ট পোর্টাল' },
    desc: {
      en: 'Create an account or sign in with your Registration ID to view prescriptions & reports.',
      bn: 'অ্যাকাউন্ট তৈরি বা লগইন করে নিজের প্রেসক্রিপশন ও রিপোর্ট দেখুন ও প্রিন্ট করুন।',
    },
    cta: { en: 'Open Portal', bn: 'পোর্টাল খুলুন' },
    iconWrap: 'bg-sky-50 text-sky-800 md:group-hover:bg-sky-700 md:group-hover:text-white',
    badgeClass: 'bg-sky-50 text-sky-800',
  },
  {
    to: '/admin',
    icon: Lock,
    badge: { en: 'Manage Bookings', bn: 'বুকিং ব্যবস্থাপনা' },
    title: { en: 'Admin', bn: 'অ্যাডমিন' },
    desc: {
      en: 'Protected staff dashboard to upload patient files, manage records, and check audit logs.',
      bn: 'চেম্বার স্টাফদের জন্য ফাইল আপলোড, রেকর্ড ব্যবস্থাপনা ও অ্যাক্টিভিটি লগ।',
    },
    cta: { en: 'Staff Login', bn: 'স্টাফ লগইন' },
    iconWrap: 'bg-slate-100 text-slate-800 md:group-hover:bg-[#0e2a6e] md:group-hover:text-white',
    badgeClass: 'bg-slate-100 text-slate-700',
  },
]

const specialties = [
  {
    icon: Baby,
    title: { en: 'Antenatal & Normal Delivery', bn: 'গর্ভকালীন ও নরমাল ডেলিভারি' },
    desc: {
      en: 'Structured trimester checkups, safe normal delivery preparation, and postnatal recovery support.',
      bn: 'নিয়মিত চেকআপ, নিরাপদ নরমাল ডেলিভারির প্রস্তুতি এবং প্রসবোত্তর যত্ন।',
    },
  },
  {
    icon: Stethoscope,
    title: { en: 'Gynecology & Menopause', bn: 'গাইনি ও মেনোপজ কেয়ার' },
    desc: {
      en: 'Evidence-based care for PCOS, hormonal imbalance, fibroids, and long-term women’s health.',
      bn: 'পিসিওএস, হরমোন সমস্যা, ফাইব্রয়েড ও নারীদের দীর্ঘমেয়াদী চিকিৎসা।',
    },
  },
  {
    icon: Activity,
    title: { en: 'Laparoscopic Surgery', bn: 'ল্যাপারোস্কোপিক সার্জারি' },
    desc: {
      en: 'Minimally invasive surgical planning with smaller incisions, faster recovery, and follow-up.',
      bn: 'কম কাটাছেঁড়ায় আধুনিক সার্জারি, দ্রুত আরোগ্য ও ফলো-আপ সুবিধা।',
    },
  },
  {
    icon: HeartHandshake,
    title: { en: 'Fertility Counseling', bn: 'ফার্টিলিটি কাউন্সিলিং' },
    desc: {
      en: 'Clear diagnostic guidance and compassionate care tailored for couples.',
      bn: 'দম্পতিদের জন্য সঠিক ডায়াগনোসিস পরিকল্পনা ও আন্তরিক পরামর্শ।',
    },
  },
]

const reviews = [
  {
    name: { en: 'Sabina Yasmin', bn: 'সাবিনা ইয়াসমিন' },
    tag: { en: 'Central Placenta Previa · Jashore', bn: 'সেন্ট্রাল প্লাসেন্টা প্রিভিয়া · যশোর' },
    quote: {
      en: 'After 3 previous C-sections, Dr. Mukti handled my critical surgery with utmost calm and precision. Both baby and I are healthy.',
      bn: 'আগের ৩টি সিজারের পর জটিল অবস্থায় ম্যাডাম অত্যন্ত দক্ষতার সাথে অপারেশন করেছেন। আমি ও বাচ্চা দুজনেই সুস্থ আছি।',
    },
  },
  {
    name: { en: 'Nusrat Jahan', bn: 'নুসরাত জাহান' },
    tag: { en: 'Online Consultation (৳800)', bn: 'অনলাইন কনসালটেশন (৳800)' },
    quote: {
      en: 'Booked an online video serial from outside Jashore with bKash TrxID. Clear report review and reassuring guidance.',
      bn: 'যশোরের বাইরে থেকে বিকাশে ৳800 দিয়ে সিরিয়াল নিয়েছিলাম। রিপোর্ট দেখে খুব স্পষ্ট ও ভরসাযোগ্য পরামর্শ পেয়েছি।',
    },
  },
  {
    name: { en: 'Farhana Akter', bn: 'ফারহানা আক্তার' },
    tag: { en: 'Antenatal Care · Ibn Sina', bn: 'গর্ভকালীন সেবা · ইবনে সিনা' },
    quote: {
      en: 'Transparent chamber timing, respectful staff, and practical normal delivery support throughout every trimester.',
      bn: 'চেম্বারের সময়সূচি একদম পরিষ্কার, প্রতিটি ভিজিটে ধৈর্য ধরে সব প্রশ্নের উত্তর দেন।',
    },
  },
]

const faqs = [
  {
    q: {
      en: 'How do I book an online video consultation (৳800)?',
      bn: 'অনলাইন ভিডিও কনসালটেশন (৳800) সিরিয়াল কীভাবে নেব?',
    },
    a: {
      en: 'Click "Online Serial (৳800)", send the fixed ৳800 fee to bKash 01621874587, enter your TrxID and patient details, and submit to keep your receipt.',
      bn: '“অনলাইন সিরিয়াল (৳800)” বাটনে ক্লিক করে বিকাশ 01621874587 নম্বরে ৳800 পাঠান, তারপর TrxID ও রোগীর তথ্য দিয়ে ফর্ম জমা দিন।',
    },
  },
  {
    q: {
      en: 'What are the Jashore chamber hours and closed day?',
      bn: 'যশোর চেম্বারের সময়সূচি ও সাপ্তাহিক বন্ধের দিন কবে?',
    },
    a: {
      en: 'Chambers run Saturday to Thursday: Ibn Sina Hospital (10:00 AM – 2:00 PM) and Daratana Hospital (5:00 PM – 8:00 PM). Friday is closed.',
      bn: 'শনিবার থেকে বৃহস্পতিবার চেম্বার খোলা: ইবনে সিনা হাসপাতাল (সকাল ১০টা – দুপুর ২টা) এবং দড়াটানা হাসপাতাল (বিকাল ৫টা – রাত ৮টা)। শুক্রবার বন্ধ।',
    },
  },
  {
    q: {
      en: 'Can I share ultrasound or lab reports before my visit?',
      bn: 'ভিজিটের আগে আল্ট্রাসনোগ্রাম বা ল্যাব রিপোর্ট পাঠানো যাবে?',
    },
    a: {
      en: 'Yes. You can mention your report summary in the booking form or share via WhatsApp (01601874467) and track records in the Patient Portal.',
      bn: 'হ্যাঁ, বুকিং ফর্মে বা WhatsApp (01601874467)-এ রিপোর্টের তথ্য দিতে পারেন এবং পেশেন্ট পোর্টালে ফলো-আপ রাখতে পারেন।',
    },
  },
  {
    q: {
      en: 'Where can I read the detailed surgery case study?',
      bn: 'বিস্তারিত সার্জারি কেস স্টাডি কোথায় পড়ব?',
    },
    a: {
      en: 'Click the Stories button under the Hero slider to open the full bilingual Central Placenta Previa case study page.',
      bn: 'হিরো স্লাইডারের নিচের “স্টোরিজ” বাটনে ক্লিক করলে বাংলা ও ইংরেজিতে সম্পূর্ণ কেস স্টাডি পেজ খুলবে।',
    },
  },
]

const copy = {
  en: {
    openToday: 'Chambers open today',
    bkashReady: 'Online Serial & bKash Ready',
    fridayOff: 'Friday Off',
    titleLine1: "Women's health,",
    titleLine2: 'held with grace',
    heroDesc:
      'Dr. Nurjahan (Mukti) is a consultant gynecologist and laparoscopic surgeon in Jashore, offering evidence-based, deeply personal care through pregnancy, fertility, surgery and menopause.',
    telehealth: 'Online Telehealth Consultation',
    normalDelivery: 'Normal Delivery Registration',
    storiesBtn: 'Stories',
    serialLabel: 'Serial Line',
    whatsappLabel: 'WhatsApp',
    active: 'Active',
    aboutBadge: 'About & Credentials',
    aboutTitle: 'Calm, evidence-based care for every stage',
    aboutDesc:
      'Antenatal monitoring, safe normal delivery guidance, laparoscopic procedures, and serial booking with transparent chamber schedules in Jashore.',
    fcpsSub: 'Obs & Gynae',
    directSerial: 'Direct Serial',
    hubBadge: 'Quick Service Pages',
    hubTitle: '4 dedicated portals in one place',
    hubSubtitle: 'Open booking, maternity registration, patient records, or staff admin directly.',
    servicesBadge: 'Services',
    servicesTitle: 'Specialized care under one roof',
    portalLink: 'Patient Portal',
    reviewsBadge: 'Patient Reviews',
    reviewsTitle: 'Trusted by families in Jashore & beyond',
    readCaseStudy: 'Read Full Case Study',
    faqBadge: 'FAQ',
    faqTitle: 'Frequently asked questions',
    assistBadge: 'Direct Assistance',
    assistTitle: 'Ready to book your Jashore chamber serial?',
    bookNow: 'Book Serial Now',
    addressLine: 'House-68, Jail Road, Daratana, Ghop, Jashore.',
  },
  bn: {
    openToday: 'আজ চেম্বার খোলা আছে',
    bkashReady: 'অনলাইন সিরিয়াল ও বিকাশ চালু',
    fridayOff: 'শুক্রবার বন্ধ',
    titleLine1: 'নারীর স্বাস্থ্য,',
    titleLine2: 'যত্ন ও আস্থায়',
    heroDesc:
      'ডাঃ নুরজাহান মুক্তি (এমবিবিএস, এফসিপিএস — অবস ও গাইনি) যশোরের একজন কনসালট্যান্ট গাইনোকোলজিস্ট ও ল্যাপারোস্কোপিক সার্জন। গর্ভকালীন সেবা, ফার্টিলিটি, সার্জারি ও মেনোপজে তিনি নির্ভরযোগ্য চিকিৎসা দেন।',
    telehealth: 'অনলাইন টেলিহেলথ পরামর্শ',
    normalDelivery: 'নরমাল ডেলিভারি রেজিস্ট্রেশন',
    storiesBtn: 'স্টোরিজ',
    serialLabel: 'সিরিয়াল নম্বর',
    whatsappLabel: 'হোয়াটসঅ্যাপ',
    active: 'সক্রিয়',
    aboutBadge: 'পরিচিতি ও যোগ্যতা',
    aboutTitle: 'প্রতিটি ধাপে প্রশান্ত ও প্রমাণভিত্তিক চিকিৎসা',
    aboutDesc:
      'গর্ভকালীন পর্যবেক্ষণ, নিরাপদ নরমাল ডেলিভারি গাইডেন্স, ল্যাপারোস্কোপিক সার্জারি এবং যশোরে নির্ধারিত সময়ে সিরিয়াল বুকিং সুবিধা।',
    fcpsSub: 'অবস ও গাইনি',
    directSerial: 'সরাসরি সিরিয়াল',
    hubBadge: 'মূল সেবা পেজসমূহ',
    hubTitle: '৪টি আলাদা পোর্টাল এক জায়গায়',
    hubSubtitle: 'সিরিয়াল বুকিং, নরমাল ডেলিভারি, পেশেন্ট পোর্টাল বা অ্যাডমিনে সরাসরি যান।',
    servicesBadge: 'সেবাসমূহ',
    servicesTitle: 'এক ছাদের নিচে বিশেষায়িত সেবা',
    portalLink: 'পেশেন্ট পোর্টাল',
    reviewsBadge: 'রোগীর মতামত',
    reviewsTitle: 'যশোর ও আশপাশের পরিবারগুলোর আস্থা',
    readCaseStudy: 'সম্পূর্ণ কেস স্টাডি দেখুন',
    faqBadge: 'জিজ্ঞাসা',
    faqTitle: 'সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর',
    assistBadge: 'সরাসরি সহায়তা',
    assistTitle: 'যশোর চেম্বারে সিরিয়াল নিতে প্রস্তুত?',
    bookNow: 'এখনই সিরিয়াল নিন',
    addressLine: 'হাউজ-৬৮, জেল রোড, দড়াটানা, ঘোপ, যশোর।',
  },
}

const formatLocalizedNumber = (num, lang) =>
  Number(num).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US')

export default function Home({ lang = 'en' }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [slideDir, setSlideDir] = useState('next')
  const [brokenImages, setBrokenImages] = useState({})
  const [openFaq, setOpenFaq] = useState(0)

  const activeLang = lang === 'bn' ? 'bn' : 'en'
  const c = copy[activeLang]
  const t = uiText?.[activeLang] || {}

  const serialPhone = contactInfo?.serialPhone || '01926-576245'
  const whatsappPhone = contactInfo?.whatsappPhone || '01601874467'
  const telHref = `tel:${serialPhone.replace(/[^0-9+]/g, '')}`

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideDir('next')
      setActiveIndex((prev) => (prev + 1) % heroSlides.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index, direction = 'next') => {
    setSlideDir(direction)
    setActiveIndex((index + heroSlides.length) % heroSlides.length)
  }

  const currentSlide = heroSlides[activeIndex]

  return (
    <main id="home" className="mx-auto max-w-6xl space-y-12 px-4 py-6">
      <style>{`
        @keyframes slideFromRight {
          0% { opacity: 0; transform: translateX(16px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideFromLeft {
          0% { opacity: 0; transform: translateX(-16px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @media (min-width: 768px) {
          @keyframes slideFromRight {
            0% { opacity: 0; transform: translateX(34px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          @keyframes slideFromLeft {
            0% { opacity: 0; transform: translateX(-34px); }
            100% { opacity: 1; transform: translateX(0); }
          }
        }
        .anim-slide-right {
          animation: slideFromRight 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .anim-slide-left {
          animation: slideFromLeft 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .anim-slide-right, .anim-slide-left { animation: none; }
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative grid gap-5 md:grid-cols-12 md:items-stretch">
        <div
          className="pointer-events-none absolute -inset-x-6 -top-6 -z-10 h-72 rounded-[36px] opacity-80 blur-2xl"
          style={{
            background:
              'radial-gradient(circle at 20% 25%, rgba(27,67,155,0.14), transparent 55%), radial-gradient(circle at 85% 30%, rgba(14,165,233,0.12), transparent 50%)',
          }}
        />

        <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-[#f3f6ff] via-[#eef3ff] to-white p-6 shadow-sm transition-all duration-300 md:col-span-7 md:hover:-translate-y-0.5 md:hover:shadow-[0_24px_52px_-16px_rgba(14,42,110,0.26)] sm:p-8">
          <div
            key={`text-${currentSlide.id}-${slideDir}-${activeLang}`}
            className={slideDir === 'next' ? 'anim-slide-left' : 'anim-slide-right'}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1b439b]/10 px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#1b439b]">
                <Sparkles className="h-3.5 w-3.5" />
                {c.openToday}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {c.bkashReady}
              </span>
              <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-[11px] font-semibold text-rose-700">
                {c.fridayOff}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {c.titleLine1}
              <span className="block bg-gradient-to-r from-[#0e2a6e] to-[#2563eb] bg-clip-text text-transparent">
                {c.titleLine2}
              </span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {c.heroDesc}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/book"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1b439b] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#0f62fe] md:hover:-translate-y-0.5 md:hover:shadow-md sm:text-sm"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out md:group-hover:translate-x-full" />
                <Video className="relative h-4 w-4 transition-transform duration-200 md:group-hover:scale-110" />
                <span className="relative">{t.bookCta || c.telehealth}</span>
              </Link>

              <Link
                to="/normal-delivery"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 transition-all duration-200 hover:border-[#1b439b] hover:bg-[#1b439b]/5 hover:text-[#1b439b] md:hover:-translate-y-0.5 md:hover:shadow-sm sm:text-sm"
              >
                <HeartHandshake className="h-4 w-4 text-[#1b439b] transition-transform duration-200 md:group-hover:scale-110" />
                <span>{c.normalDelivery}</span>
              </Link>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 text-xs text-slate-600">
            <span>
              {c.serialLabel}: <strong className="text-slate-900">{serialPhone}</strong> -{' '}
              {c.whatsappLabel}: <strong className="text-slate-900">{whatsappPhone}</strong>
            </span>
            <span className="font-semibold text-emerald-700">{c.active}</span>
          </div>
        </div>

        {/* Hero Image Slider Card */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 md:col-span-5 md:hover:-translate-y-0.5 md:hover:shadow-[0_24px_52px_-16px_rgba(14,42,110,0.26)]">
          <div className="relative flex min-h-[300px] flex-1 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e2a6e] via-[#173f9e] to-[#2563eb] text-white">
            <div className="absolute top-3 right-3 z-20 rounded-xl border border-white/25 bg-white/95 px-3 py-1.5 text-right text-slate-900 shadow-sm">
              <div className="text-xs font-extrabold text-[#0e2a6e]">
                {currentSlide.statTitle[activeLang]}
              </div>
              <div className="text-[10px] font-semibold text-slate-500">
                {currentSlide.statSub[activeLang]}
              </div>
            </div>

            <div
              key={`img-${currentSlide.id}-${slideDir}-${activeLang}`}
              className={`flex h-full w-full flex-col items-center justify-center p-6 text-center ${
                slideDir === 'next' ? 'anim-slide-right' : 'anim-slide-left'
              }`}
            >
              {!brokenImages[currentSlide.id] ? (
                <img
                  src={currentSlide.image}
                  alt={activeLang === 'bn' ? contactInfo.doctorNameBn : contactInfo.doctorNameEn}
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [currentSlide.id]: true }))
                  }
                  className="h-56 w-full rounded-2xl border border-white/20 object-cover shadow-md"
                />
              ) : (
                <div className="flex h-36 w-36 items-center justify-center rounded-full border-4 border-white bg-[#1b439b] text-white shadow-lg">
                  <span className="text-3xl font-extrabold tracking-wide">
                    {currentSlide.fallbackLabel}
                  </span>
                </div>
              )}

              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#1b439b] shadow-sm">
                <Award className="h-3.5 w-3.5" />
                {currentSlide.tag[activeLang]}
              </span>
              <p className="mt-1.5 text-xs font-medium text-blue-100">
                {currentSlide.caption[activeLang]}
              </p>
            </div>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1, 'prev')}
              aria-label="Previous doctor photo"
              className="absolute top-1/2 left-3 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:text-[#1b439b] md:hover:scale-105"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1, 'next')}
              aria-label="Next doctor photo"
              className="absolute top-1/2 right-3 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:text-[#1b439b] md:hover:scale-105"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx, idx >= activeIndex ? 'next' : 'prev')}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-7 bg-[#1b439b]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <Link
              to="/stories"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0e2a6e] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition hover:bg-[#1b439b] md:hover:-translate-y-0.5"
            >
              <Award className="h-3.5 w-3.5" />
              <span>{c.storiesBtn}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Online Video Consultation (৳800) */}
      <VideoConsultationSection lang={activeLang} />

      {/* 4 Dedicated Service Portal Cards */}
      <section id="service-portals" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold tracking-[0.16em] text-[#1b439b] uppercase">
              {c.hubBadge}
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
              {c.hubTitle}
            </h2>
          </div>
          <p className="text-xs text-slate-500 sm:text-sm">{c.hubSubtitle}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {serviceHubCards.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.to}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_12px_30px_-16px_rgba(14,42,110,0.18)] transition-all duration-300 hover:border-blue-300 md:hover:-translate-y-1.5 md:hover:shadow-[0_24px_48px_-16px_rgba(14,42,110,0.28)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-300 md:group-hover:scale-105 ${card.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${card.badgeClass}`}
                    >
                      {card.badge[activeLang]}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                    {card.title[activeLang]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {card.desc[activeLang]}
                  </p>
                </div>

                <Link
                  to={card.to}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0e2a6e] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all duration-200 hover:bg-[#1b439b] md:group-hover:shadow-md"
                >
                  <span>{card.cta[activeLang]}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 md:group-hover:translate-x-0.5" />
                </Link>
              </div>
            )
          })}
        </div>
      </section>

            {/* About & Credentials (#about) */}
      <section id="about" className="space-y-4">
        <div className="group grid gap-5 rounded-3xl border border-blue-200/80 bg-gradient-to-br from-white via-[#f8faff] to-[#eef3ff] p-6 shadow-[0_14px_34px_-16px_rgba(14,42,110,0.22)] transition-all duration-300 hover:border-blue-300 md:hover:-translate-y-1 md:hover:shadow-[0_26px_54px_-16px_rgba(27,67,155,0.32)] sm:p-7 md:grid-cols-12 md:items-center">
          <div className="space-y-2 md:col-span-7">
            <span className="inline-flex items-center rounded-full bg-[#1b439b]/10 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1b439b] uppercase">
              {c.aboutBadge}
            </span>
            <h2 className="font-serif text-2xl font-bold text-slate-900">{c.aboutTitle}</h2>
            <p className="text-sm leading-relaxed text-slate-600">{c.aboutDesc}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:col-span-5">
            <div className="rounded-2xl border border-blue-200/80 bg-white p-4 shadow-[0_10px_24px_-12px_rgba(14,42,110,0.18)] transition-all duration-300 hover:border-[#1b439b]/50 md:hover:-translate-y-1 md:hover:shadow-[0_18px_34px_-12px_rgba(27,67,155,0.28)]">
              <ShieldCheck className="h-5 w-5 text-[#1b439b]" />
              <div className="mt-2 text-base font-extrabold text-[#0e2a6e]">
                {activeLang === 'bn' ? 'এফসিপিএস' : 'FCPS'}
              </div>
              <div className="text-xs text-slate-600">{c.fcpsSub}</div>
            </div>
            <a
              href={telHref}
              className="rounded-2xl border border-sky-200/90 bg-gradient-to-br from-white to-sky-50/70 p-4 shadow-[0_10px_24px_-12px_rgba(14,165,233,0.24)] transition-all duration-300 hover:border-[#1b439b] md:hover:-translate-y-1 md:hover:shadow-[0_18px_36px_-12px_rgba(27,67,155,0.34)]"
            >
              <PhoneCall className="h-5 w-5 text-[#0f62fe]" />
              <div className="mt-2 text-base font-extrabold text-[#0e2a6e]">{c.directSerial}</div>
              <div className="text-xs text-slate-600">{serialPhone}</div>
            </a>
          </div>
        </div>

        {/* Dark Navy Credential Bar with Auto Number Count */}
        <div className="grid gap-3 rounded-3xl bg-gradient-to-r from-[#0b225c] via-[#123585] to-[#0e2a6e] p-5 text-white shadow-[0_20px_46px_-16px_rgba(9,27,71,0.55)] sm:grid-cols-2 lg:grid-cols-4">
          {credentialStrip.map((item) => (
            <div
              key={item.title.en}
              className="rounded-2xl border border-sky-300/25 bg-white/10 px-4 py-3 shadow-[0_8px_22px_-10px_rgba(2,132,199,0.3)] backdrop-blur-xs transition-all duration-300 hover:border-sky-300/60 hover:bg-white/15 md:hover:-translate-y-1 md:hover:shadow-[0_18px_34px_-10px_rgba(56,189,248,0.35)]"
            >
              <div className="flex items-baseline gap-2">
                <CountUpStat
                  target={item.value}
                  prefix={item.prefix || ''}
                  suffix={item.suffix || ''}
                  formatValue={(val) => formatLocalizedNumber(val, activeLang)}
                  className="text-2xl font-extrabold tracking-tight text-sky-300"
                />
                <span className="text-sm font-bold text-white">{item.title[activeLang]}</span>
              </div>
              <p className="mt-1 text-xs text-blue-100/90">{item.sub[activeLang]}</p>
            </div>
          ))}
        </div>
      </section>


      {/* Chambers Section (#chambers) */}
      <ChambersSection lang={activeLang} />

      {/* Services / Specialties (#services) */}
      <section id="services" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold tracking-[0.16em] text-[#1b439b] uppercase">
              {c.servicesBadge}
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
              {c.servicesTitle}
            </h2>
          </div>
          <Link
            to="/portal"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1b439b] hover:underline"
          >
            <span>{c.portalLink}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title.en}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-300 md:hover:-translate-y-1 md:hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef3ff] text-[#1b439b] transition md:group-hover:bg-[#1b439b] md:group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3.5 text-base font-bold text-slate-900">
                  {item.title[activeLang]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.desc[activeLang]}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Patient Reviews / মতামত (#reviews) */}
      <section id="reviews" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold tracking-[0.16em] text-[#1b439b] uppercase">
              {c.reviewsBadge}
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
              {c.reviewsTitle}
            </h2>
          </div>
          <Link
            to="/stories"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0e2a6e] shadow-xs transition hover:border-[#0e2a6e] hover:bg-blue-50/60"
          >
            <Award className="h-3.5 w-3.5" />
            <span>{c.readCaseStudy}</span>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((rev) => (
            <article
              key={rev.name.en}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-200 md:hover:-translate-y-1 md:hover:shadow-md"
            >
              <div>
                <Quote className="h-5 w-5 text-[#1b439b]/60" />
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {rev.quote[activeLang]}
                </p>
              </div>
              <div className="mt-4 border-t border-slate-100 pt-3">
                <div className="text-sm font-bold text-slate-900">{rev.name[activeLang]}</div>
                <div className="text-xs text-[#1b439b]">{rev.tag[activeLang]}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

            {/* FAQ / জিজ্ঞাসা (#faq) */}
      <section id="faq" className="space-y-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#1b439b]/10 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1b439b] uppercase">
            {c.faqBadge}
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
            {c.faqTitle}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx
            return (
              <div
                key={item.q.en}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? 'border-[#1b439b]/60 shadow-[0_18px_38px_-14px_rgba(27,67,155,0.28)]'
                    : 'border-slate-200/90 shadow-[0_10px_26px_-14px_rgba(14,42,110,0.16)] hover:border-blue-300 md:hover:-translate-y-0.5 md:hover:shadow-[0_18px_34px_-14px_rgba(27,67,155,0.26)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-[#f4f7ff]"
                >
                  <span className="flex items-center gap-2.5 text-sm font-bold text-slate-900 sm:text-base">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#0e2a6e] text-white'
                          : 'bg-[#eef3ff] text-[#1b439b]'
                      }`}
                    >
                      <HelpCircle className="h-4 w-4" />
                    </span>
                    <span>{item.q[activeLang]}</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0e2a6e]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-blue-100 bg-gradient-to-r from-[#f4f7ff] to-[#eef4ff] px-5 py-3.5 text-sm leading-relaxed text-slate-700">
                    {item.a[activeLang]}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Direct Assistance Strip (#contact) */}
      <section
        id="contact"
        className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#0e2a6e] to-[#1b439b] p-6 text-white shadow-md sm:flex-row sm:items-center sm:p-7"
      >
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-sky-200 uppercase">
            {c.assistBadge}
          </p>
          <h2 className="mt-1 font-serif text-xl font-bold sm:text-2xl">{c.assistTitle}</h2>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-blue-100">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-sky-200" />
              {c.serialLabel}: <strong className="text-white">{serialPhone}</strong>
            </span>
            <span>·</span>
            <span>
              {c.whatsappLabel}: <strong className="text-white">{whatsappPhone}</strong>
            </span>
            <span>·</span>
            <span>{c.addressLine}</span>
          </p>
        </div>

        <Link
          to="/book"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0e2a6e] shadow-sm transition hover:bg-sky-50 md:hover:-translate-y-0.5"
        >
          <span>{c.bookNow}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </main>
  )
}
