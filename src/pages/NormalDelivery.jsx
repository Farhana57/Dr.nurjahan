import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HeartHandshake,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  CalendarCheck,
  Phone,
  Sparkles,
  ClipboardList,
  FileDown,
} from 'lucide-react'
import { contactInfo } from '../data/mockData'

const BKASH_NUMBER = '01621874587'
const ADVANCE_FEE = 2000
const STORAGE_SERIAL = 'mukti_delivery_serial_v1'
const STORAGE_BOOKINGS = 'mukti_bookings_list_v1'

const copy = {
  en: {
    badge: 'Maternity & Normal Delivery Project',
    title: 'Normal Delivery Care & Registration',
    subtitle:
      'Structured antenatal checkups, safe normal delivery support, and 24/7 guidance under Dr. Nurjahan (Mukti), MBBS, FCPS (Obs & Gynae).',
    bookSerialCta: 'Full Booking & Receipt',
    callChamber: 'Call Chamber',
    pillarsTitle: 'What This Project Includes',
    pillars: [
      {
        title: 'Antenatal Monitoring',
        desc: 'Scheduled checkups, BP/weight tracking, and ultrasound guidance throughout pregnancy.',
      },
      {
        title: 'Normal Delivery Readiness',
        desc: 'Evidence-based birth planning, pain-coping guidance, and timely hospital coordination.',
      },
      {
        title: 'Postnatal & Lactation Care',
        desc: 'Recovery follow-up, wound/stitch checks, and newborn feeding support.',
      },
    ],
    cardTitle: 'Special Project Card',
    cardSub: 'Normal Delivery Project · Advance Registration (৳2,000)',
    nextSerial: 'Next Serial No',
    nameLabel: '1. Patient Name *',
    namePh: 'Enter patient name',
    ageLabel: '2. Age *',
    agePh: 'e.g., 25',
    guardianLabel: '3. Husband / Guardian Name *',
    guardianPh: 'Enter husband or guardian name',
    mobileLabel: 'Mobile / WhatsApp Number *',
    mobilePh: '017XXXXXXXX',
    addressLabel: 'Address *',
    addressPh: 'Area / Thana / District',
    eddLabel: 'Expected Delivery Date (EDD)',
    bkashLabel: 'bKash Personal',
    copyBtn: 'Copy Number',
    copiedBtn: 'Copied',
    methodLabel: 'Payment Method',
    methodVal: 'bKash Advance',
    trxLabel: 'Transaction ID (TrxID) *',
    trxPh: 'e.g., 9A7B6C5D',
    noteLabel: 'Problem / Note (Optional)',
    notePh: 'Write brief symptoms, pregnancy week, or note',
    submitBtn: 'Book Serial & Register (৳2,000)',
    errRequired: 'Please fill all required (*) fields.',
    errTrx: 'Please enter a valid bKash Transaction ID (TrxID).',
    successTitle: 'Normal Delivery Registration Saved',
    regId: 'Registration ID',
    serialNo: 'Serial No',
    paidAmt: 'Advance Paid',
    printBtn: 'Print / Save Slip',
    registerAnother: 'Register another patient',
  },
  bn: {
    badge: 'মাতৃত্বকালীন ও নরমাল ডেলিভারি প্রজেক্ট',
    title: 'নরমাল ডেলিভারি সেবা ও রেজিস্ট্রেশন',
    subtitle:
      'ডাঃ নুরজাহান (মুক্তি), MBBS, FCPS (Obs & Gynae)-এর তত্ত্বাবধানে নিয়মিত অ্যান্টিনেটাল চেকআপ, নিরাপদ নরমাল ডেলিভারি প্রস্তুতি ও সার্বক্ষণিক গাইডলাইন।',
    bookSerialCta: 'বুকিং ও রিসিট পেজ',
    callChamber: 'চেম্বারে কল করুন',
    pillarsTitle: 'এই প্রজেক্টে যা যা থাকছে',
    pillars: [
      {
        title: 'নিয়মিত গর্ভকালীন পর্যবেক্ষণ',
        desc: 'নির্ধারিত চেকআপ, প্রেশার ও ওজন পর্যবেক্ষণ এবং প্রয়োজনীয় রিপোর্ট গাইডেন্স।',
      },
      {
        title: 'নরমাল ডেলিভারির প্রস্তুতি',
        desc: 'সঠিক বার্থ প্ল্যান, মানসিক প্রস্তুতি এবং জরুরি মুহূর্তে হাসপাতাল সমন্বয়।',
      },
      {
        title: 'প্রসবোত্তর ও নবজাতকের যত্ন',
        desc: 'ফলো-আপ ভিজিট, রিকভারি সাপোর্ট এবং ব্রেস্টফিডিং পরামর্শ।',
      },
    ],
    cardTitle: 'স্পেশাল প্রজেক্ট কার্ড',
    cardSub: 'নরমাল ডেলিভারি প্রজেক্ট · অগ্রিম রেজিস্ট্রেশন (৳২,০০০)',
    nextSerial: 'পরবর্তী সিরিয়াল নং',
    nameLabel: '১. রোগীর নাম *',
    namePh: 'রোগীর পূর্ণ নাম লিখুন',
    ageLabel: '২. বয়স *',
    agePh: 'যেমন: ২৫',
    guardianLabel: '৩. স্বামী / অভিভাবকের নাম *',
    guardianPh: 'স্বামী বা অভিভাবকের নাম লিখুন',
    mobileLabel: 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *',
    mobilePh: '017XXXXXXXX',
    addressLabel: 'ঠিকানা *',
    addressPh: 'এলাকা / থানা / জেলা',
    eddLabel: 'সম্ভাব্য ডেলিভারির তারিখ (EDD)',
    bkashLabel: 'বিকাশ পার্সোনাল',
    copyBtn: 'নম্বর কপি',
    copiedBtn: 'কপি হয়েছে',
    methodLabel: 'পেমেন্ট মেথড',
    methodVal: 'bKash Advance',
    trxLabel: 'ট্রানজেকশন আইডি (TrxID) *',
    trxPh: 'যেমন: 9A7B6C5D',
    noteLabel: 'সমস্যা / নোট (ঐচ্ছিক)',
    notePh: 'সপ্তাহ, উপসর্গ বা সংক্ষিপ্ত নোট লিখুন',
    submitBtn: 'সিরিয়াল বুক ও রেজিস্ট্রেশন (৳২,০০০)',
    errRequired: 'অনুগ্রহ করে (*) চিহ্নিত সব তথ্য পূরণ করুন।',
    errTrx: 'অনুগ্রহ করে সঠিক বিকাশ Transaction ID (TrxID) দিন।',
    successTitle: 'নরমাল ডেলিভারি রেজিস্ট্রেশন সম্পন্ন',
    regId: 'রেজিস্ট্রেশন আইডি',
    serialNo: 'সিরিয়াল নং',
    paidAmt: 'অগ্রিম জমা',
    printBtn: 'স্লিপ প্রিন্ট / PDF',
    registerAnother: 'নতুন রেজিস্ট্রেশন করুন',
  },
}

export default function NormalDelivery({ lang = 'en' }) {
  const activeLang = lang === 'bn' ? 'bn' : 'en'
  const c = copy[activeLang]

  const [serialNo, setSerialNo] = useState(() => {
    try {
      return Number(localStorage.getItem(STORAGE_SERIAL)) || 1
    } catch {
      return 1
    }
  })

  const [form, setForm] = useState({
    patientName: '',
    age: '',
    guardianName: '',
    mobile: '',
    address: '',
    edd: '',
    trxId: '',
    note: '',
  })

  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [slip, setSlip] = useState(null)

  const telHref = useMemo(
    () => `tel:${(contactInfo?.serialPhone || '01926-576245').replace(/[^0-9+]/g, '')}`,
    []
  )

  const handleCopy = async () => {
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
    setError('')

    if (
      !form.patientName.trim() ||
      !form.age.trim() ||
      !form.guardianName.trim() ||
      !form.mobile.trim() ||
      !form.address.trim()
    ) {
      setError(c.errRequired)
      return
    }

    if (!form.trxId.trim()) {
      setError(c.errTrx)
      return
    }

    const currentSerial = serialNo
    const nextSerial = currentSerial + 1
    const regId = `ND-2027-${String(currentSerial).padStart(4, '0')}`
    const ref = `GW-${Math.floor(100000 + Math.random() * 900000)}`

    const entry = {
      ref,
      regId,
      serialNo: currentSerial,
      amount: `${ADVANCE_FEE.toLocaleString()} BDT`,
      dateText: new Date().toLocaleDateString('en-GB'),
      type: 'Normal Delivery Advance',
      patientName: form.patientName.trim(),
      guardianName: form.guardianName.trim(),
      mobile: form.mobile.trim(),
      address: form.address.trim(),
      edd: form.edd || '-',
      method: 'bKash Advance',
      trxId: form.trxId.trim(),
    }

    try {
      localStorage.setItem(STORAGE_SERIAL, String(nextSerial))
      const prev = JSON.parse(localStorage.getItem(STORAGE_BOOKINGS) || '[]')
      localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify([entry, ...prev]))
    } catch {
      // ignore storage errors
    }

    setSerialNo(nextSerial)
    setSlip(entry)
  }

  const inputCls =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-2xs outline-none transition-all duration-200 focus:border-[#1b439b] focus:shadow-[0_0_0_4px_rgba(27,67,155,0.14)]'

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <style>{`
        @keyframes ndSlideUp {
          0% { opacity: 0; transform: translateY(22px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .nd-anim-up { animation: ndSlideUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      {/* Hero Banner */}
      <section className="nd-anim-up relative overflow-hidden rounded-3xl border border-sky-300/25 bg-gradient-to-br from-[#081942] via-[#0e2a6e] to-[#173f9e] p-6 text-white shadow-[0_24px_54px_-18px_rgba(9,27,71,0.65)] sm:p-9">
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #38bdf8, transparent 70%)' }}
        />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/30 bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-wider text-sky-200 uppercase">
              <HeartHandshake className="h-3.5 w-3.5" />
              {c.badge}
            </span>
            <h1 className="font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
              {c.title}
            </h1>
            <p className="text-sm leading-relaxed text-blue-100/90 sm:text-base">{c.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0e2a6e] shadow-md transition hover:-translate-y-0.5 hover:bg-sky-50 sm:text-sm"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>{c.bookSerialCta}</span>
            </Link>
            <a
              href={telHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/20 sm:text-sm"
            >
              <Phone className="h-4 w-4 text-sky-300" />
              <span>{c.callChamber}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3 Care Pillars */}
      <section className="grid gap-4 md:grid-cols-3">
        {c.pillars.map((p, idx) => (
          <div
            key={p.title}
            style={{ animationDelay: `${idx * 80}ms` }}
            className="nd-anim-up rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_38px_-14px_rgba(14,42,110,0.2)]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef3ff] text-[#1b439b]">
              <Sparkles className="h-5 w-5" />
            </span>
            <h2 className="mt-3.5 text-base font-extrabold text-slate-900">{p.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.desc}</p>
          </div>
        ))}
      </section>

      {/* Registration Card + Slip */}
      <section className="grid items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {slip ? (
            <div className="nd-anim-up rounded-3xl border border-emerald-200 bg-white p-6 shadow-md sm:p-8">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-extrabold text-slate-900">
                    {c.successTitle}
                  </h2>
                  <p className="text-xs font-semibold text-emerald-700">
                    {slip.ref} · {slip.dateText}
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <dt className="text-xs text-slate-500">{c.regId}</dt>
                  <dd className="mt-0.5 font-extrabold text-slate-900">{slip.regId}</dd>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <dt className="text-xs text-slate-500">{c.serialNo}</dt>
                  <dd className="mt-0.5 font-extrabold text-[#0e2a6e]">#{slip.serialNo}</dd>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <dt className="text-xs text-slate-500">{c.paidAmt}</dt>
                  <dd className="mt-0.5 font-extrabold text-emerald-700">{slip.amount}</dd>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <dt className="text-xs text-slate-500">{c.trxLabel.replace(' *', '')}</dt>
                  <dd className="mt-0.5 font-bold text-slate-900">{slip.trxId}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0e2a6e] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1b439b]"
                >
                  <FileDown className="h-4 w-4" />
                  <span>{c.printBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSlip(null)
                    setForm({
                      patientName: '',
                      age: '',
                      guardianName: '',
                      mobile: '',
                      address: '',
                      edd: '',
                      trxId: '',
                      note: '',
                    })
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  {c.registerAnother}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="nd-anim-up rounded-3xl border border-slate-200/85 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-[0_24px_52px_-16px_rgba(14,42,110,0.2)] sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#1b439b]">
                    <ClipboardList className="h-3.5 w-3.5" />
                    {c.cardTitle}
                  </span>
                  <p className="mt-2 text-xs text-slate-500">{c.cardSub}</p>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-[#f4f7ff] px-4 py-2 text-right">
                  <div className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    {c.nextSerial}
                  </div>
                  <div className="text-lg font-extrabold text-[#0e2a6e]">{serialNo}</div>
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700">
                  {error}
                </div>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.patientName}
                    onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                    placeholder={c.namePh}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.ageLabel}
                  </label>
                  <input
                    type="number"
                    min="14"
                    max="60"
                    required
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    placeholder={c.agePh}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.guardianLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.guardianName}
                    onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                    placeholder={c.guardianPh}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.mobileLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder={c.mobilePh}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.eddLabel}
                  </label>
                  <input
                    type="date"
                    value={form.edd}
                    onChange={(e) => setForm({ ...form, edd: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.addressLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder={c.addressPh}
                    className={inputCls}
                  />
                </div>
              </div>

              {/* bKash Advance Box */}
              <div className="mt-6 space-y-4 rounded-2xl border border-pink-200/80 bg-[#fff7fa] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-extrabold text-slate-900">
                    {c.bkashLabel}: <span className="text-pink-600">{BKASH_NUMBER}</span> · ৳2,000
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-pink-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-pink-700"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? c.copiedBtn : c.copyBtn}</span>
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">
                      {c.methodLabel}
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={c.methodVal}
                      className={`${inputCls} bg-slate-50 font-semibold text-slate-700`}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">
                      {c.trxLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.trxId}
                      onChange={(e) => setForm({ ...form, trxId: e.target.value })}
                      placeholder={c.trxPh}
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  {c.noteLabel}
                </label>
                <textarea
                  rows="3"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder={c.notePh}
                  className={inputCls}
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0e2a6e] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b439b] hover:shadow-[0_14px_28px_-10px_rgba(14,42,110,0.45)]"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{c.submitBtn}</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Summary Card */}
        <aside className="rounded-3xl border border-sky-300/25 bg-gradient-to-b from-[#0e2a6e] via-[#0b235c] to-[#081942] p-6 text-white shadow-lg lg:col-span-4">
          <h3 className="font-serif text-xl font-bold">Dr. Nurjahan (Mukti)</h3>
          <p className="mt-1 text-xs text-blue-100/85">
            MBBS, FCPS (Obs &amp; Gynae) · Laparoscopic Surgeon · Jashore
          </p>

          <ul className="mt-5 space-y-2.5 text-xs text-blue-100">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
              <span>Advance booking fee: ৳2,000 via bKash Personal ({BKASH_NUMBER})</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
              <span>Chambers: Ibn Sina Hospital &amp; Daratana Hospital (Sat–Thu)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
              <span>Serial &amp; WhatsApp: {contactInfo?.serialPhone || '01926-576245'}</span>
            </li>
          </ul>
        </aside>
      </section>
    </main>
  )
}
