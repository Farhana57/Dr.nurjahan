import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Phone,
  MessageCircle,
  Mail,
  CalendarCheck,
  MapPin,
  Clock,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react'
import { contactInfo } from '../data/mockData'

const FB_PAGE_URL = 'https://www.facebook.com/share/1ARPMk9dPY/'
const PORTFOLIO_URL = 'https://farhanacom.vercel.app/'
const AGENCY_URL = 'https://uptotechsyl.com/'

const quickLinks = [
  { to: '/', label: { en: 'Home', bn: 'হোম' } },
  { to: '/normal-delivery', label: { en: 'Normal Delivery', bn: 'নরমাল ডেলিভারি' } },
  { to: '/book', label: { en: 'Book a Serial', bn: 'সিরিয়াল বুক করুন' } },
  { to: '/portal', label: { en: 'Patient Portal', bn: 'পেশেন্ট পোর্টাল' } },
  { to: '/admin', label: { en: 'Admin', bn: 'অ্যাডমিন' } },
]

const footerCopy = {
  en: {
    scheduleBadge: 'Sat - Thu · 10:00 AM - 8:00 PM (Friday Closed)',
    ctaTitle: 'Need a chamber serial or maternity guidance?',
    bookSerial: 'Book a Serial',
    doctorBn: 'ডাঃ নুরজাহান মুক্তি',
    doctorEn: 'Dr. Nurjahan Mukti',
    bio: "MBBS, FCPS (Obs & Gynae) — Women's Healthcare, Laparoscopic Surgery & Normal Delivery Platform in Jashore.",
    fbPage: 'Facebook Page',
    whatsapp: 'WhatsApp',
    quickLinks: 'Quick Links',
    contactChambers: 'Contact & Chambers',
    serialPrefix: 'Serial',
    whatsappPrefix: 'WhatsApp',
    emailPrefix: 'Email',
    appointmentsPrefix: 'Appointments',
    address: 'House-68, Jail Road, Daratana, Ghop, Jashore.',
    hoursLine: 'Morning: 10:00 AM - 2:00 PM · Evening: 5:00 PM - 8:00 PM',
    copyright: '© 2026 Dr. Nurjahan (Mukti). All rights reserved.',
    developedBy: 'Developed by',
    developerName: 'Farhana Khatun',
    poweredBy: 'Powered by UptoTechSyl',
    agencyEmailLabel: 'Email: contact@uptotechsyl.com',
    disclaimer:
      'This website is for general information and does not replace an in-person consultation.',
  },
  bn: {
    scheduleBadge: 'শনি - বৃহস্পতি · সকাল ১০:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
    ctaTitle: 'চেম্বার সিরিয়াল বা মাতৃত্বকালীন পরামর্শ প্রয়োজন?',
    bookSerial: 'সিরিয়াল বুক করুন',
    doctorBn: 'ডাঃ নুরজাহান মুক্তি',
    doctorEn: 'Dr. Nurjahan Mukti',
    bio: 'এমবিবিএস, এফসিপিএস (অবস ও গাইনি) — যশোরে নারী স্বাস্থ্য, ল্যাপারোস্কোপিক সার্জারি ও নরমাল ডেলিভারি সেবা প্ল্যাটফর্ম।',
    fbPage: 'ফেসবুক পেজ',
    whatsapp: 'হোয়াটসঅ্যাপ',
    quickLinks: 'দ্রুত লিংক',
    contactChambers: 'যোগাযোগ ও চেম্বার',
    serialPrefix: 'সিরিয়াল',
    whatsappPrefix: 'হোয়াটসঅ্যাপ',
    emailPrefix: 'ইমেইল',
    appointmentsPrefix: 'অ্যাপয়েন্টমেন্ট',
    address: 'হাউজ-৬৮, জেল রোড, দড়াটানা, ঘোপ, যশোর।',
    hoursLine: 'সকাল: ১০:০০ - দুপুর ২:০০ · সন্ধ্যা: ৫:০০ - রাত ৮:০০',
    copyright: '© ২০২৬ ডাঃ নুরজাহান (মুক্তি)। সর্বস্বত্ব সংরক্ষিত।',
    developedBy: 'তৈরিতে',
    developerName: 'ফারহানা খাতুন',
    poweredBy: 'পাওয়ার্ড বাই UptoTechSyl',
    agencyEmailLabel: 'ইমেইল: contact@uptotechsyl.com',
    disclaimer:
      'এই ওয়েবসাইটের তথ্য শুধুমাত্র সাধারণ সচেতনতার জন্য; এটি সরাসরি চিকিৎসকের পরামর্শের বিকল্প নয়।',
  },
}

export default function Footer({ lang: externalLang, setLang: setExternalLang }) {
  const [localLang, setLocalLang] = useState('en')
  const activeLang = (externalLang ?? localLang) === 'bn' ? 'bn' : 'en'

  const handleLangChange = (nextLang) => {
    setLocalLang(nextLang)
    if (typeof setExternalLang === 'function') {
      setExternalLang(nextLang)
    }
  }

  const t = footerCopy[activeLang]

  const serialPhone = contactInfo?.serialPhone || '01926-576245'
  const whatsappPhone = contactInfo?.whatsappPhone || '01601874467'
  const email = contactInfo?.email || 'nurjahanmukti67@gmail.com'
  const appointmentsEmail = contactInfo?.appointmentsEmail || 'appointments@drnurjahan.com'
  const address = activeLang === 'bn' ? t.address : contactInfo?.address || t.address

  const telHref = `tel:${serialPhone.replace(/[^0-9+]/g, '')}`
  const waHref = `https://wa.me/88${whatsappPhone.replace(/[^0-9]/g, '')}`

  return (
    <footer className="relative mt-16 overflow-hidden rounded-t-3xl border-t border-sky-300/25 bg-gradient-to-br from-[#0b225c] via-[#173f9e] to-[#0e2a6e] pb-20 text-slate-200 shadow-[0_-18px_45px_-18px_rgba(9,27,71,0.4)] sm:pb-8 md:rounded-t-[36px]">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-300/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-8">
        {/* Top CTA Strip */}
        <div className="mb-12 flex flex-col justify-between gap-4 rounded-3xl border border-white/15 bg-white/10 p-6 shadow-lg backdrop-blur-md sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-sky-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.scheduleBadge}
            </span>
            <h2 className="mt-2 font-serif text-xl font-bold text-white sm:text-2xl">
              {t.ctaTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/book"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0e2a6e] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-50 hover:shadow-md"
            >
              <CalendarCheck className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              <span>{t.bookSerial}</span>
            </Link>
            <a
              href={telHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#0e2a6e]"
            >
              <Phone className="h-4 w-4" />
              <span>{serialPhone}</span>
            </a>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/25 bg-white/15 font-serif text-lg font-bold text-white shadow-inner">
                N
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">
                  {contactInfo?.doctorNameBn || t.doctorBn}
                </h3>
                <p className="text-xs font-medium text-sky-200">
                  {contactInfo?.doctorNameEn || t.doctorEn}
                </p>
              </div>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-blue-100/90 sm:text-sm">
              {t.bio}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={FB_PAGE_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#1877f2] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0f62d6]"
              >
                <span className="font-sans text-sm font-extrabold leading-none">f</span>
                <span>{t.fbPage}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#22c55e] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#16a34a]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.whatsapp}</span>
              </a>
            </div>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="text-xs font-bold tracking-[0.16em] text-sky-200 uppercase">
              {t.quickLinks}
            </p>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1.5 text-blue-100/90 transition-all duration-200 hover:translate-x-1 hover:text-white"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-sky-300 transition-transform duration-200 group-hover:translate-x-0.5" />
                    <span className="relative">
                      {item.label[activeLang]}
                      <span className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left scale-x-0 bg-sky-300 transition-transform duration-300 group-hover:scale-x-100" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-xs sm:text-sm md:col-span-4">
            <p className="text-xs font-bold tracking-[0.16em] text-sky-200 uppercase">
              {t.contactChambers}
            </p>

            <div className="space-y-2.5">
              <a
                href={telHref}
                className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-blue-100 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-sky-300" />
                <span>
                  {t.serialPrefix}: {serialPhone}
                </span>
              </a>

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-blue-100 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>
                  {t.whatsappPrefix}: {whatsappPhone}
                </span>
              </a>

              <a
                href={`mailto:${email}`}
                className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-blue-100 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-sky-300" />
                <span className="truncate">{email}</span>
              </a>

              <a
                href={`mailto:${appointmentsEmail}`}
                className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-blue-100 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
              >
                <CalendarCheck className="h-4 w-4 shrink-0 text-sky-300" />
                <span className="truncate">{appointmentsEmail}</span>
              </a>

              <div className="flex items-start gap-2.5 pt-1 text-xs text-blue-100/90">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <span>{address}</span>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-blue-100/80">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <span>{t.hoursLine}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal, Language & Credits */}
        <div className="mt-10 space-y-3 border-t border-white/15 pt-6 text-xs text-blue-200/85">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p>{t.copyright}</p>

            <div className="flex items-center rounded-full border border-white/20 bg-white/10 p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => handleLangChange('en')}
                className={`rounded-full px-3 py-1 transition-all duration-200 ${
                  activeLang === 'en'
                    ? 'bg-white text-[#0e2a6e] shadow-sm'
                    : 'text-blue-100 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLangChange('bn')}
                className={`rounded-full px-3 py-1 transition-all duration-200 ${
                  activeLang === 'bn'
                    ? 'bg-white text-[#0e2a6e] shadow-sm'
                    : 'text-blue-100 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 text-[11px] text-blue-100/90 sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span>
                {t.developedBy}{' '}
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-white underline-offset-2 hover:underline"
                >
                  {t.developerName}
                </a>
              </span>
              <span aria-hidden="true">|</span>
              <a
                href={AGENCY_URL}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white underline-offset-2 hover:underline"
              >
                {t.poweredBy}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="mailto:contact@uptotechsyl.com"
                className="hover:text-white hover:underline"
              >
                {t.agencyEmailLabel}
              </a>
            </div>

            <p className="text-center text-blue-200/75 sm:text-right">{t.disclaimer}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
