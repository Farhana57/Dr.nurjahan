import { useState } from 'react'
import {
  Video,
  MessageCircle,
  CalendarCheck,
  X,
  Copy,
  Check,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'
import { contactInfo } from '../data/mockData'

const BKASH_NUMBER = '01621874587'
const FIXED_FEE = 800

const copyText = {
  en: {
    badge: 'Online Video Consultation',
    feeBadge: 'Fixed Fee: ৳800',
    titleLine1: 'Consult by video call',
    titleLine2: 'from anywhere',
    desc: 'Fixed consultation fee ৳800. If you cannot visit the chamber in person or need urgent report review, book a serial via video call or WhatsApp from home.',
    whatsappBtn: 'Book on WhatsApp',
    serialBtn: 'Online Serial (৳800)',
    modalBadge: 'Online Video Consultation',
    modalFee: 'Fixed Fee: ৳800',
    modalTitle: 'Online Appointment Booking',
    modalSub:
      'Send the fixed ৳800 fee to the bKash number below for video call or WhatsApp consultation and submit your TrxID & details.',
    patientName: 'Patient Name *',
    age: 'Age *',
    phone: '017XXXXXXXX *',
    address: 'Address / District',
    methodBkash: 'bKash (৳800)',
    methodNagad: 'Nagad (৳800)',
    methodRocket: 'Rocket (৳800)',
    trxId: 'TRANSACTION ID (TRXID) *',
    bkashLabel: 'bKash Number:',
    copy: 'Copy',
    copied: 'Copied',
    notes: 'Write about your problem or report',
    submit: 'Confirm Booking & Pay ৳800',
    successTitle: 'Booking Request Submitted',
    successSub: 'Your ৳800 advance serial request is recorded. Keep your TrxID for verification.',
    close: 'Close',
    requiredErr: 'Please fill patient name, age, phone, date, and TrxID.',
  },
  bn: {
    badge: 'অনলাইন ভিডিও কনসালটেশন',
    feeBadge: 'নির্ধারিত ফি: ৳800',
    titleLine1: 'দূরদূরান্ত থেকে ভিডিও কলের মাধ্যমে পরামর্শ',
    titleLine2: 'নিন',
    desc: 'নির্ধারিত কনসালটেশন ফি ৳800। সরাসরি চেম্বারে আসার সুযোগ না থাকলে বা জরুরি রিপোর্ট পর্যালোচনার জন্য ঘরে বসেই ভিডিও কল বা WhatsApp-এর মাধ্যমে সিরিয়াল বুক করতে পারেন।',
    whatsappBtn: 'হোয়াটসঅ্যাপে বুক করুন',
    serialBtn: 'অনলাইন সিরিয়াল (৳800)',
    modalBadge: 'Online Video Consultation',
    modalFee: 'নির্ধারিত ফি: ৳800',
    modalTitle: 'অনলাইন অ্যাপয়েন্টমেন্ট বুকিং',
    modalSub:
      'ভিডিও কল বা WhatsApp পরামর্শের জন্য ৳800 নির্ধারিত ফি নিচের বিকাশ নম্বরে পাঠিয়ে TrxID ও তথ্য দিন।',
    patientName: 'রোগীর নাম *',
    age: 'বয়স *',
    phone: '017XXXXXXXX *',
    address: 'ঠিকানা / জেলা',
    methodBkash: 'bKash (৳800)',
    methodNagad: 'Nagad (৳800)',
    methodRocket: 'Rocket (৳800)',
    trxId: 'TRANSACTION ID (TRXID) *',
    bkashLabel: 'বিকাশ নম্বর:',
    copy: 'কপি করুন',
    copied: 'কপি হয়েছে',
    notes: 'সমস্যা বা রিপোর্ট সম্পর্কে লিখুন',
    submit: 'বুকিং নিশ্চিত করুন (৳800)',
    successTitle: 'বুকিং রিকোয়েস্ট জমা হয়েছে',
    successSub: 'আপনার ৳800 অ্যাডভান্স সিরিয়াল অনুরোধ সংরক্ষিত হয়েছে। ভেরিফিকেশনের জন্য TrxID সংরক্ষণ করুন।',
    close: 'বন্ধ করুন',
    requiredErr: 'অনুগ্রহ করে রোগীর নাম, বয়স, ফোন, তারিখ এবং TrxID দিন।',
  },
}

const initialForm = {
  patientName: '',
  age: '',
  phone: '',
  date: '',
  address: '',
  method: 'bKash (৳800)',
  trxId: '',
  notes: '',
}

export default function VideoConsultationSection({ lang = 'en', onBookingCreated }) {
  const activeLang = lang === 'bn' ? 'bn' : 'en'
  const t = copyText[activeLang]

  const [openModal, setOpenModal] = useState(false)
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [receipt, setReceipt] = useState(null)

  const whatsappPhone = (contactInfo?.whatsappPhone || '01601874467').replace(/[^0-9]/g, '')
  const waMsg = encodeURIComponent(
    activeLang === 'bn'
      ? 'আসসালামু আলাইকুম, আমি ডাঃ নুরজাহান মুক্তি ম্যাডামের অনলাইন ভিডিও কনসালটেশন (৳800) সিরিয়াল নিতে চাই।'
      : 'Hello, I would like to book an Online Video Consultation (৳800) serial with Dr. Nurjahan Mukti.'
  )
  const waHref = `https://wa.me/88${whatsappPhone}?text=${waMsg}`

  const handleCopyBkash = async () => {
    try {
      await navigator.clipboard.writeText(BKASH_NUMBER)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (
      !form.patientName.trim() ||
      !form.age.trim() ||
      !form.phone.trim() ||
      !form.date.trim() ||
      !form.trxId.trim()
    ) {
      setError(t.requiredErr)
      return
    }

    setError('')
    const newReceipt = {
      id: `VID-${Date.now().toString().slice(-6)}`,
      ...form,
      fee: FIXED_FEE,
      bkashNumber: BKASH_NUMBER,
      createdAt: new Date().toLocaleString(),
    }

    try {
      const existing = JSON.parse(localStorage.getItem('onlineVideoBookings') || '[]')
      localStorage.setItem('onlineVideoBookings', JSON.stringify([newReceipt, ...existing]))
    } catch {
      // ignore storage errors
    }

    if (typeof onBookingCreated === 'function') {
      onBookingCreated(newReceipt)
    }

    setReceipt(newReceipt)
  }

  const resetAndClose = () => {
    setOpenModal(false)
    setReceipt(null)
    setError('')
    setForm(initialForm)
  }

  return (
    <>
      <style>{`
        @keyframes shadowPulseCard {
          0%, 100% {
            box-shadow: 0 14px 34px -18px rgba(14, 42, 110, 0.22), 0 0 0 0 rgba(27, 67, 155, 0.08);
          }
          50% {
            box-shadow: 0 22px 46px -16px rgba(14, 42, 110, 0.34), 0 0 28px -6px rgba(37, 99, 235, 0.16);
          }
        }
        @keyframes modalShadowIn {
          0% {
            opacity: 0;
            transform: translateY(14px) scale(0.97);
            box-shadow: 0 4px 12px rgba(14, 42, 110, 0.08);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            box-shadow: 0 28px 70px -15px rgba(14, 42, 110, 0.45);
          }
        }
        .video-card-shadow {
          animation: shadowPulseCard 4.2s ease-in-out infinite;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .video-card-shadow:hover {
          transform: translateY(-3px);
          box-shadow: 0 26px 54px -16px rgba(14, 42, 110, 0.38);
        }
        .modal-shadow-anim {
          animation: modalShadowIn 0.32s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      <section
        id="telehealth"
        className="video-card-shadow rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#f5f7fb] via-white to-[#eef3ff] p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold text-slate-700 shadow-xs">
                <Video className="h-3.5 w-3.5 text-[#1b439b]" />
                {t.badge}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100/90 px-3.5 py-1 text-xs font-extrabold text-amber-900">
                <Sparkles className="h-3.5 w-3.5" />
                {t.feeBadge}
              </span>
            </div>

            <h2 className="font-serif text-2xl leading-snug font-bold text-slate-900 sm:text-3xl">
              {t.titleLine1} <span className="text-[#0e2a6e]">{t.titleLine2}</span>
            </h2>

            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">{t.desc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-50/80 px-5 py-3 text-sm font-bold text-emerald-700 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#22c55e] hover:text-white hover:shadow-md"
            >
              <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              <span>{t.whatsappBtn}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setReceipt(null)
                setError('')
                setOpenModal(true)
              }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#0e2a6e] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(14,42,110,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b439b] hover:shadow-lg"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
              <CalendarCheck className="relative h-4 w-4" />
              <span className="relative">{t.serialBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {openModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-shadow-anim relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-7">
            <button
              type="button"
              onClick={resetAndClose}
              aria-label={t.close}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0e2a6e]">
                <Video className="h-3.5 w-3.5" />
                {t.modalBadge}
              </span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
                {t.modalFee}
              </span>
            </div>

            <h3 className="mt-3 text-xl font-extrabold text-slate-900">{t.modalTitle}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{t.modalSub}</p>

            {receipt ? (
              <div className="mt-5 space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                <div className="flex items-center gap-2 text-emerald-800">
                  <ShieldCheck className="h-5 w-5" />
                  <h4 className="text-base font-extrabold">{t.successTitle}</h4>
                </div>
                <p className="text-xs text-emerald-900/90 sm:text-sm">{t.successSub}</p>
                <div className="grid gap-2 rounded-xl bg-white p-4 text-xs text-slate-700 sm:grid-cols-2">
                  <div>
                    <strong>ID:</strong> {receipt.id}
                  </div>
                  <div>
                    <strong>Fee:</strong> ৳{receipt.fee} ({receipt.method})
                  </div>
                  <div>
                    <strong>Patient:</strong> {receipt.patientName} ({receipt.age})
                  </div>
                  <div>
                    <strong>Phone:</strong> {receipt.phone}
                  </div>
                  <div>
                    <strong>Date:</strong> {receipt.date}
                  </div>
                  <div>
                    <strong>TrxID:</strong> {receipt.trxId}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full rounded-xl bg-[#0e2a6e] py-3 text-sm font-bold text-white transition hover:bg-[#1b439b]"
                >
                  {t.close}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                {error && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                    {error}
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-12">
                  <input
                    type="text"
                    required
                    value={form.patientName}
                    onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                    placeholder={t.patientName}
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0e2a6e] sm:col-span-8"
                  />
                  <input
                    type="text"
                    required
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    placeholder={t.age}
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0e2a6e] sm:col-span-4"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={t.phone}
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0e2a6e]"
                  />
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0e2a6e]"
                  />
                </div>

                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder={t.address}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0e2a6e]"
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  <select
                    value={form.method}
                    onChange={(e) => setForm({ ...form, method: e.target.value })}
                    className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0e2a6e]"
                  >
                    <option value="bKash (৳800)">{t.methodBkash}</option>
                    <option value="Nagad (৳800)">{t.methodNagad}</option>
                    <option value="Rocket (৳800)">{t.methodRocket}</option>
                  </select>
                  <input
                    type="text"
                    required
                    value={form.trxId}
                    onChange={(e) => setForm({ ...form, trxId: e.target.value })}
                    placeholder={t.trxId}
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm uppercase outline-none transition focus:border-[#0e2a6e]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-pink-200 bg-pink-50/70 px-4 py-3 text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center gap-2 font-bold text-slate-800">
                    <span>{t.bkashLabel}</span>
                    <span className="font-mono text-pink-700">{BKASH_NUMBER}</span>
                    <span className="rounded-md bg-pink-100 px-2 py-0.5 text-xs font-extrabold text-pink-800">
                      ৳{FIXED_FEE}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyBkash}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#e2136e] px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#c50f5e]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? t.copied : t.copy}</span>
                  </button>
                </div>

                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder={t.notes}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0e2a6e]"
                />

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0e2a6e] py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#1b439b]"
                >
                  {t.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
