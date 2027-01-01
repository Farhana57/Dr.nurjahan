import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Mail,
  Send,
  CheckCircle2,
  Building2,
  CalendarCheck,
  ExternalLink,
} from 'lucide-react'
import { contactInfo } from '../data/mockData'

const copy = {
  en: {
    badge: 'Get In Touch',
    title: 'Contact & Chambers',
    subtitle:
      'Reach Dr. Nurjahan (Mukti)’s chamber directly for serials, report inquiries, or maternity guidance in Jashore.',
    fridayOff: 'Friday Closed',
    cards: {
      serial: 'Direct Serial',
      whatsapp: 'WhatsApp',
      email: 'Email Support',
      hours: 'Chamber Hours',
    },
    hoursMain: 'Sat – Thu · 10:00 AM – 8:00 PM',
    hoursSub: 'Morning: 10 AM – 2 PM · Evening: 5 PM – 8 PM',
    addressTitle: 'Primary Location',
    address: 'House-68, Jail Road, Daratana, Ghop, Jashore.',
    chambersTitle: 'Jashore Chambers',
    chambers: [
      {
        name: 'Ibn Sina Hospital & Diagnostic Center',
        area: 'Daratana, Jashore',
        time: '10:00 AM – 2:00 PM (Sat – Thu)',
      },
      {
        name: 'Daratana Hospital & Diagnostic Complex',
        area: 'Jail Road, Ghop, Jashore',
        time: '5:00 PM – 8:00 PM (Sat – Thu)',
      },
    ],
    mapBadge: 'Live Location Map',
    mapTitle: 'Find Us at Daratana, Jashore',
    openMap: 'Open in Google Maps',
    formTitle: 'Send a Quick Message',
    formSub: 'Have a question about serials, ultrasound reports, or normal delivery?',
    nameLabel: 'Your Name *',
    namePh: 'Enter your name',
    phoneLabel: 'Mobile / WhatsApp *',
    phonePh: '017XXXXXXXX',
    msgLabel: 'Message *',
    msgPh: 'Write your question or brief note...',
    sendBtn: 'Send Message',
    sentTitle: 'Message Received!',
    sentSub: 'Thank you. Our chamber assistant will contact you shortly on your mobile number.',
    sendAnother: 'Send another message',
    bookCta: 'Book a Serial Online',
  },
  bn: {
    badge: 'যোগাযোগ করুন',
    title: 'যোগাযোগ ও চেম্বার ঠিকানা',
    subtitle:
      'যশোরে সিরিয়াল, রিপোর্ট বা মাতৃত্বকালীন পরামর্শের জন্য ডাঃ নুরজাহান (মুক্তি)-এর চেম্বারে সরাসরি যোগাযোগ করুন।',
    fridayOff: 'শুক্রবার বন্ধ',
    cards: {
      serial: 'সরাসরি সিরিয়াল',
      whatsapp: 'হোয়াটসঅ্যাপ',
      email: 'ইমেইল সাপোর্ট',
      hours: 'চেম্বারের সময়',
    },
    hoursMain: 'শনি – বৃহস্পতি · সকাল ১০:০০ – রাত ৮:০০',
    hoursSub: 'সকাল: ১০টা – ২টা · বিকাল: ৫টা – রাত ৮টা',
    addressTitle: 'মূল ঠিকানা',
    address: 'হাউজ-৬৮, জেল রোড, দড়াটানা, ঘোপ, যশোর।',
    chambersTitle: 'যশোরের চেম্বারসমূহ',
    chambers: [
      {
        name: 'ইবনে সিনা হাসপাতাল ও ডায়াগনস্টিক সেন্টার',
        area: 'দড়াটানা, যশোর',
        time: 'সকাল ১০:০০ – দুপুর ২:০০ (শনি – বৃহস্পতি)',
      },
      {
        name: 'দড়াটানা হাসপাতাল ও ডায়াগনস্টিক কমপ্লেক্স',
        area: 'জেল রোড, ঘোপ, যশোর',
        time: 'বিকাল ৫:০০ – রাত ৮:০০ (শনি – বৃহস্পতি)',
      },
    ],
    mapBadge: 'লোকেশন ম্যাপ',
    mapTitle: 'দড়াটানা, যশোরের অবস্থান',
    openMap: 'Google Maps-এ দেখুন',
    formTitle: 'সরাসরি বার্তা পাঠান',
    formSub: 'সিরিয়াল, আল্ট্রাসনোগ্রাম রিপোর্ট বা নরমাল ডেলিভারি সম্পর্কে কোনো প্রশ্ন আছে?',
    nameLabel: 'আপনার নাম *',
    namePh: 'আপনার নাম লিখুন',
    phoneLabel: 'মোবাইল / হোয়াটসঅ্যাপ *',
    phonePh: '017XXXXXXXX',
    msgLabel: 'বার্তা *',
    msgPh: 'আপনার প্রশ্ন বা সংক্ষিপ্ত নোট লিখুন...',
    sendBtn: 'বার্তা পাঠান',
    sentTitle: 'বার্তা পাঠানো হয়েছে!',
    sentSub: 'ধন্যবাদ। আমাদের চেম্বার অ্যাসিস্ট্যান্ট শীঘ্রই আপনার নম্বরে যোগাযোগ করবেন।',
    sendAnother: 'আরেকটি বার্তা পাঠান',
    bookCta: 'অনলাইনে সিরিয়াল নিন',
  },
}

export default function Contact({ lang = 'en' }) {
  const activeLang = lang === 'bn' ? 'bn' : 'en'
  const c = copy[activeLang]

  const serialPhone = contactInfo?.serialPhone || '01926-576245'
  const whatsappPhone = contactInfo?.whatsappPhone || '01601874467'
  const telHref = `tel:${serialPhone.replace(/[^0-9+]/g, '')}`
  const waHref = `https://wa.me/88${whatsappPhone.replace(/[^0-9]/g, '')}`

  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) return
    setSubmitted(true)
    setForm({ name: '', phone: '', message: '' })
  }

  const contactCards = [
    {
      icon: Phone,
      label: c.cards.serial,
      value: serialPhone,
      sub: c.fridayOff,
      href: telHref,
      delay: '0ms',
    },
    {
      icon: MessageCircle,
      label: c.cards.whatsapp,
      value: whatsappPhone,
      sub: 'Chat & Reports',
      href: waHref,
      external: true,
      delay: '80ms',
    },
    {
      icon: Mail,
      label: c.cards.email,
      value: 'nurjahanmukti67@gmail.com',
      sub: 'appointments@drnurjahan.com',
      href: 'mailto:nurjahanmukti67@gmail.com',
      delay: '160ms',
    },
    {
      icon: Clock,
      label: c.cards.hours,
      value: c.hoursMain,
      sub: c.hoursSub,
      href: null,
      delay: '240ms',
    },
  ]

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <style>{`
        @keyframes contactSlideUp {
          0% { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes contactSlideLeft {
          0% { opacity: 0; transform: translateX(-30px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes contactSlideRight {
          0% { opacity: 0; transform: translateX(30px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .anim-up { animation: contactSlideUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .anim-left { animation: contactSlideLeft 0.65s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .anim-right { animation: contactSlideRight 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both; }
      `}</style>

      {/* Footer-Style Dark Navy Hero Banner */}
      <section className="anim-up relative overflow-hidden rounded-3xl border border-sky-300/25 bg-gradient-to-br from-[#081942] via-[#0e2a6e] to-[#173f9e] p-6 text-white shadow-[0_24px_54px_-18px_rgba(9,27,71,0.65)] sm:p-9">
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #38bdf8, transparent 70%)' }}
        />

        <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/30 bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-wider text-sky-200 uppercase">
              <MapPin className="h-3.5 w-3.5" />
              {c.badge}
            </span>
            <h1 className="font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
              {c.title}
            </h1>
            <p className="text-sm leading-relaxed text-blue-100/90 sm:text-base">{c.subtitle}</p>
          </div>

          <Link
            to="/book"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0e2a6e] shadow-md transition hover:-translate-y-0.5 hover:bg-sky-50 sm:text-sm"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>{c.bookCta}</span>
          </Link>
        </div>
      </section>

      {/* 4 Contact Info Cards with Staggered Slide Animation */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contactCards.map((item) => {
          const Icon = item.icon
          const inner = (
            <div
              style={{ animationDelay: item.delay }}
              className="anim-up group flex h-full flex-col justify-between rounded-2xl border border-sky-300/20 bg-gradient-to-b from-[#0f2f7a] to-[#0b225c] p-5 text-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-300/50 hover:shadow-[0_20px_40px_-14px_rgba(14,42,110,0.55)]"
            >
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-sky-300 transition group-hover:scale-110 group-hover:bg-sky-400 group-hover:text-[#081942]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="mt-3.5 text-[11px] font-bold tracking-wider text-sky-200/90 uppercase">
                  {item.label}
                </div>
                <div className="mt-1 text-sm font-extrabold break-all text-white">
                  {item.value}
                </div>
              </div>
              <div className="mt-2.5 text-xs text-blue-100/80">{item.sub}</div>
            </div>
          )

          if (!item.href) return <div key={item.label}>{inner}</div>
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className="block"
            >
              {inner}
            </a>
          )
        })}
      </section>

      {/* Split Section: Left Map & Chambers + Right Message Form */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Left: Google Map + Chamber Cards */}
        <div className="anim-left space-y-5 lg:col-span-7">
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:shadow-[0_22px_48px_-16px_rgba(14,42,110,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#f5f8ff] px-5 py-3.5">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#1b439b] uppercase">
                  {c.mapBadge}
                </span>
                <h2 className="text-base font-bold text-slate-900">{c.mapTitle}</h2>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Daratana+Hospital+Jail+Road+Jashore+Bangladesh"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0e2a6e] px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#1b439b]"
              >
                <span>{c.openMap}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="h-[300px] w-full bg-slate-100 sm:h-[340px]">
              <iframe
                title="Dr. Nurjahan Mukti Chamber Map Jashore"
                src="https://maps.google.com/maps?q=Daratana,%20Jail%20Road,%20Jashore,%20Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {c.chambers.map((ch) => (
              <div
                key={ch.name}
                className="rounded-2xl border border-slate-200/85 bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef3ff] text-[#1b439b]">
                    <Building2 className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{ch.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">{ch.area}</p>
                    <p className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <Clock className="h-3 w-3" />
                      {ch.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Dark Navy Footer-Style Quick Message Form */}
        <div className="anim-right lg:col-span-5">
          <div className="h-full rounded-3xl border border-sky-300/25 bg-gradient-to-b from-[#0e2a6e] via-[#0b235c] to-[#081942] p-6 text-white shadow-[0_22px_48px_-16px_rgba(9,27,71,0.6)] sm:p-7">
            <h2 className="font-serif text-2xl font-bold">{c.formTitle}</h2>
            <p className="mt-1 text-xs leading-relaxed text-blue-100/85">{c.formSub}</p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-emerald-300/30 bg-emerald-500/15 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-300" />
                <h3 className="mt-3 text-lg font-bold text-white">{c.sentTitle}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-emerald-100">{c.sentSub}</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#0e2a6e] transition hover:bg-sky-50"
                >
                  {c.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                    {c.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={c.namePh}
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-blue-200/60 outline-none transition focus:border-sky-300 focus:bg-white/15"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                    {c.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={c.phonePh}
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-blue-200/60 outline-none transition focus:border-sky-300 focus:bg-white/15"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                    {c.msgLabel}
                  </label>
                  <textarea
                    rows="4"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={c.msgPh}
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-blue-200/60 outline-none transition focus:border-sky-300 focus:bg-white/15"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0e2a6e] shadow-md transition hover:-translate-y-0.5 hover:bg-sky-50"
                >
                  <Send className="h-4 w-4" />
                  <span>{c.sendBtn}</span>
                </button>
              </form>
            )}

            <div className="mt-6 border-t border-white/15 pt-4 text-xs text-blue-100/80">
              <div className="font-semibold text-sky-200">{c.addressTitle}</div>
              <div className="mt-0.5">{c.address}</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
