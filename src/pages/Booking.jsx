import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  CalendarCheck,
  CheckCircle2,
  Copy,
  Check,
  CreditCard,
  FileDown,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import { contactInfo } from '../data/mockData'

const BKASH_NUMBER = '01621874587'
const NORMAL_DELIVERY_ADVANCE = 2000
const VIDEO_FEE = 800

const paymentMethods = [
  { id: 'bkash', label: 'bKash', sub: 'Advance Booking', feeLabel: 'Personal / TrxID' },
  { id: 'nagad', label: 'Nagad', sub: 'Instant Verify', feeLabel: 'Mobile Banking' },
  { id: 'rocket', label: 'Rocket', sub: 'Mobile Banking', feeLabel: 'DBBL Mobile' },
  { id: 'card', label: 'Card / Visa / Mastercard', sub: 'Online Payment', feeLabel: 'Gateway' },
]

const chambers = [
  {
    id: 'ibn-sina',
    en: 'Ibn Sina Hospital (Daratana)',
    bn: 'ইবনে সিনা হাসপাতাল (দড়াটানা)',
  },
  {
    id: 'daratana',
    en: 'Daratana Hospital & Diagnostic Complex',
    bn: 'দড়াটানা হাসপাতাল ও ডায়াগনস্টিক কমপ্লেক্স',
  },
]

const copy = {
  en: {
    pageTitle: 'Book Your Serial & Registration',
    pageSub:
      'Choose General Chamber Appointment or Normal Delivery Project — with bKash advance & instant receipt.',
    generalTab: 'General Appointment',
    deliveryTab: 'Normal Delivery Project',
    generalCardTitle: 'Doctor Appointment Form',
    generalCardSub: 'Chamber Consultation Booking · Specialist Gynecologist — Dr. Nurjahan (Mukti)',
    deliveryCardTitle: 'Special Project Card',
    deliveryCardSub: 'Normal Delivery Project · Specialist Gynecologist — Dr. Nurjahan (Mukti)',
    nextSerial: 'Next Serial No',
    step1: 'Patient Details',
    nameLabel: '1. Patient Name *',
    namePlaceholder: 'Enter patient name',
    ageLabel: '2. Age *',
    agePlaceholder: 'e.g., 25',
    guardianLabel: '3. Husband / Guardian Name *',
    guardianPlaceholder: 'Enter husband or guardian name',
    mobileLabel: 'Mobile / WhatsApp Number *',
    mobilePlaceholder: '017XXXXXXXX',
    addressLabel: 'Address *',
    addressPlaceholder: 'Area / Thana / District',
    chamberLabel: 'Select Chamber *',
    dateLabel: 'Preferred Date *',
    noteLabel: 'Problem / Note (Optional)',
    notePlaceholder: 'Write brief symptoms or note',
    step2: 'Payment Gateway Integration',
    advanceTitle: 'Advance Payment (৳2,000)',
    videoFeeTitle: 'Online Video Consultation Fee (৳800)',
    bkashPersonal: 'bKash Personal',
    copyBtn: 'Copy Number',
    copiedBtn: 'Copied',
    methodLabel: 'Payment Method',
    bkashAdvanceTag: 'bKash Advance',
    trxLabel: 'Transaction ID (TrxID) *',
    trxPlaceholder: 'e.g., 9A7B6C5D',
    submitGeneral: 'Book Serial',
    submitDelivery: 'Confirm Serial & Pay (৳2,000)',
    receiptPaid: 'Payment Successful',
    paidBadge: 'Paid',
    receiptRef: 'Receipt Ref',
    regId: 'Registration ID',
    serialNo: 'Serial No',
    amount: 'Amount',
    typeLabel: 'Booking Type',
    downloadPdf: 'Download PDF Receipt',
    savedNotice: 'Serial saved & receipt generated.',
    requiredErr: 'Please fill all required (*) fields.',
    trxErr: 'Please enter a valid bKash Transaction ID (TrxID).',
  },
  bn: {
    pageTitle: 'সিরিয়াল বুকিং ও রেজিস্ট্রেশন',
    pageSub:
      'জেনারেল চেম্বার অ্যাপয়েন্টমেন্ট অথবা নরমাল ডেলিভারি প্রজেক্ট বেছে নিন — বিকাশ অ্যাডভান্স ও তাৎক্ষণিক রিসিটসহ।',
    generalTab: 'General Appointment',
    deliveryTab: 'Normal Delivery Project',
    generalCardTitle: 'ডাক্তার অ্যাপয়েন্টমেন্ট ফর্ম',
    generalCardSub: 'চেম্বার কনসালটেশন বুকিং · ডাঃ নুরজাহান (মুক্তি)',
    deliveryCardTitle: 'স্পেশাল প্রজেক্ট কার্ড',
    deliveryCardSub: 'নরমাল ডেলিভারি প্রজেক্ট · ডাঃ নুরজাহান (মুক্তি)',
    nextSerial: 'পরবর্তী সিরিয়াল নং',
    step1: 'রোগীর তথ্য',
    nameLabel: '১. রোগীর নাম *',
    namePlaceholder: 'রোগীর পূর্ণ নাম লিখুন',
    ageLabel: '২. বয়স *',
    agePlaceholder: 'যেমন: ২৫',
    guardianLabel: '৩. স্বামী / অভিভাবকের নাম *',
    guardianPlaceholder: 'স্বামী বা অভিভাবকের নাম লিখুন',
    mobileLabel: 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *',
    mobilePlaceholder: '017XXXXXXXX',
    addressLabel: 'ঠিকানা *',
    addressPlaceholder: 'এলাকা / থানা / জেলা',
    chamberLabel: 'চেম্বার নির্বাচন করুন *',
    dateLabel: 'পছন্দের তারিখ *',
    noteLabel: 'সমস্যা / নোট (ঐচ্ছিক)',
    notePlaceholder: 'সংক্ষেপে উপসর্গ বা নোট লিখুন',
    step2: 'পেমেন্ট গেটওয়ে ইন্টিগ্রেশন',
    advanceTitle: 'অগ্রিম পেমেন্ট (৳২,০০০)',
    videoFeeTitle: 'অনলাইন ভিডিও কনসালটেশন ফি (৳৮০০)',
    bkashPersonal: 'বিকাশ পার্সোনাল',
    copyBtn: 'নম্বর কপি',
    copiedBtn: 'কপি হয়েছে',
    methodLabel: 'পেমেন্ট মেথড',
    bkashAdvanceTag: 'বিকাশ অ্যাডভান্স',
    trxLabel: 'ট্রানজেকশন আইডি (TrxID) *',
    trxPlaceholder: 'যেমন: 9A7B6C5D',
    submitGeneral: 'সিরিয়াল বুক করুন',
    submitDelivery: 'সিরিয়াল কনফার্ম ও পে করুন (৳২,০০০)',
    receiptPaid: 'পেমেন্ট সফল হয়েছে',
    paidBadge: 'পেইড',
    receiptRef: 'রিসিট রেফ',
    regId: 'রেজিস্ট্রেশন আইডি',
    serialNo: 'সিরিয়াল নং',
    amount: 'পরিমাণ',
    typeLabel: 'বুকিং ধরন',
    downloadPdf: 'রিসিট প্রিন্ট / PDF',
    savedNotice: 'সিরিয়াল সংরক্ষিত হয়েছে এবং রিসিট তৈরি হয়েছে।',
    requiredErr: 'অনুগ্রহ করে (*) চিহ্নিত সব তথ্য পূরণ করুন।',
    trxErr: 'অনুগ্রহ করে সঠিক বিকাশ Transaction ID (TrxID) দিন।',
  },
}

const STORAGE_KEY_GENERAL = 'mukti_general_serial_v1'
const STORAGE_KEY_DELIVERY = 'mukti_delivery_serial_v1'
const STORAGE_KEY_BOOKINGS = 'mukti_bookings_list_v1'

export default function Booking({ lang = 'en' }) {
  const { search } = useLocation()
  const activeLang = lang === 'bn' ? 'bn' : 'en'
  const c = copy[activeLang]

  const queryMode = useMemo(() => {
    const params = new URLSearchParams(search)
    return params.get('mode') === 'video' ? 'video' : 'chamber'
  }, [search])

  const [activeTab, setActiveTab] = useState('general') // 'general' | 'delivery'
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [generalSerial, setGeneralSerial] = useState(() => {
    try {
      return Number(localStorage.getItem(STORAGE_KEY_GENERAL)) || 1
    } catch {
      return 1
    }
  })

  const [deliverySerial, setDeliverySerial] = useState(() => {
    try {
      return Number(localStorage.getItem(STORAGE_KEY_DELIVERY)) || 1
    } catch {
      return 1
    }
  })

  const [generalForm, setGeneralForm] = useState({
    patientName: '',
    age: '',
    mobile: '',
    address: '',
    chamber: chambers[0].id,
    date: '',
    note: '',
  })

  const [deliveryForm, setDeliveryForm] = useState({
    patientName: '',
    age: '',
    guardianName: '',
    mobile: '',
    address: '',
    paymentMethod: 'bkash',
    trxId: '',
    note: '',
  })

  const [receipt, setReceipt] = useState({
    ref: 'GW-020201',
    regId: 'ND-2026-0040',
    serialNo: 1,
    amount: queryMode === 'video' ? `${VIDEO_FEE} BDT` : '3,800 BDT',
    dateText: new Date().toLocaleDateString('en-GB'),
    type: 'Consultation Fee',
    patientName: 'Sample Patient',
    method: 'bKash',
    trxId: 'DEMO-TRX',
  })

  useEffect(() => {
    if (queryMode === 'video') {
      setActiveTab('general')
    }
  }, [queryMode])

  const handleCopyBkash = async () => {
    try {
      await navigator.clipboard.writeText(BKASH_NUMBER)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const persistBooking = (entry) => {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY_BOOKINGS) || '[]')
      localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify([entry, ...existing]))
    } catch {
      // ignore storage errors
    }
  }

  const handleGeneralSubmit = (e) => {
    e.preventDefault()
    setError('')
    setNotice('')

    if (
      !generalForm.patientName.trim() ||
      !generalForm.age.trim() ||
      !generalForm.mobile.trim() ||
      !generalForm.address.trim() ||
      !generalForm.date
    ) {
      setError(c.requiredErr)
      return
    }

    const nextNum = generalSerial + 1
    setGeneralSerial(nextNum)
    try {
      localStorage.setItem(STORAGE_KEY_GENERAL, String(nextNum))
    } catch {
      // ignore
    }

    const refCode = `GW-${Math.floor(100000 + Math.random() * 900000)}`
    const regCode = `CH-2026-${String(generalSerial).padStart(4, '0')}`
    const amountText = queryMode === 'video' ? `${VIDEO_FEE} BDT` : 'Chamber Serial'

    const entry = {
      ref: refCode,
      regId: regCode,
      serialNo: generalSerial,
      amount: amountText,
      dateText: generalForm.date,
      type: queryMode === 'video' ? 'Online Video (৳800)' : 'General Chamber',
      patientName: generalForm.patientName.trim(),
      mobile: generalForm.mobile.trim(),
      chamber: generalForm.chamber,
      method: queryMode === 'video' ? 'bKash' : 'Chamber Pay',
      trxId: '-',
    }

    persistBooking(entry)
    setReceipt(entry)
    setNotice(c.savedNotice)
  }

  const handleDeliverySubmit = (e) => {
    e.preventDefault()
    setError('')
    setNotice('')

    if (
      !deliveryForm.patientName.trim() ||
      !deliveryForm.age.trim() ||
      !deliveryForm.guardianName.trim() ||
      !deliveryForm.mobile.trim() ||
      !deliveryForm.address.trim()
    ) {
      setError(c.requiredErr)
      return
    }

    if (deliveryForm.paymentMethod === 'bkash' && !deliveryForm.trxId.trim()) {
      setError(c.trxErr)
      return
    }

    const nextNum = deliverySerial + 1
    setDeliverySerial(nextNum)
    try {
      localStorage.setItem(STORAGE_KEY_DELIVERY, String(nextNum))
    } catch {
      // ignore
    }

    const refCode = `GW-${Math.floor(100000 + Math.random() * 900000)}`
    const regCode = `ND-2026-${String(deliverySerial).padStart(4, '0')}`
    const methodObj = paymentMethods.find((m) => m.id === deliveryForm.paymentMethod)

    const entry = {
      ref: refCode,
      regId: regCode,
      serialNo: deliverySerial,
      amount: `${NORMAL_DELIVERY_ADVANCE.toLocaleString()} BDT`,
      dateText: new Date().toLocaleDateString('en-GB'),
      type: 'Normal Delivery Advance',
      patientName: deliveryForm.patientName.trim(),
      guardianName: deliveryForm.guardianName.trim(),
      mobile: deliveryForm.mobile.trim(),
      method: methodObj?.label || 'bKash',
      trxId: deliveryForm.trxId.trim() || 'GATEWAY-OK',
    }

    persistBooking(entry)
    setReceipt(entry)
    setNotice(c.savedNotice)
  }

  const inputCls =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-2xs outline-none transition-all duration-200 focus:border-[#1b439b] focus:shadow-[0_0_0_4px_rgba(27,67,155,0.14)]'

  const cardAnimCls =
    'rounded-3xl border border-slate-200/85 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_52px_-16px_rgba(14,42,110,0.22)] sm:p-7'

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      {/* Header + Mode Switcher */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-serif text-3xl font-extrabold tracking-tight text-slate-900">
            {c.pageTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{c.pageSub}</p>
        </div>

        <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 shadow-xs">
          <button
            type="button"
            onClick={() => {
              setActiveTab('general')
              setError('')
              setNotice('')
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
              activeTab === 'general'
                ? 'bg-[#0e2a6e] text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Stethoscope className="h-4 w-4" />
            <span>{c.generalTab}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('delivery')
              setError('')
              setNotice('')
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
              activeTab === 'delivery'
                ? 'bg-[#1b439b] text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <HeartHandshake className="h-4 w-4" />
            <span>{c.deliveryTab}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
          {error}
        </div>
      )}
      {notice && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          {notice}
        </div>
      )}

      {/* Main Grid: Active Form (8 cols) + Payment/Receipt Sidebar (4 cols) */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {activeTab === 'general' ? (
            <form onSubmit={handleGeneralSubmit} className={cardAnimCls}>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#1b439b]">
                    <CalendarCheck className="h-3.5 w-3.5" />
                    {c.generalTab}
                  </span>
                  <h2 className="mt-2 font-serif text-xl font-bold text-slate-900">
                    {c.generalCardTitle}
                  </h2>
                  <p className="text-xs text-slate-500">{c.generalCardSub}</p>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-[#f4f7ff] px-4 py-2 text-right">
                  <div className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    {c.nextSerial}
                  </div>
                  <div className="text-lg font-extrabold text-[#0e2a6e]">{generalSerial}</div>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={generalForm.patientName}
                    onChange={(e) =>
                      setGeneralForm({ ...generalForm, patientName: e.target.value })
                    }
                    placeholder={c.namePlaceholder}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.ageLabel}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    required
                    value={generalForm.age}
                    onChange={(e) => setGeneralForm({ ...generalForm, age: e.target.value })}
                    placeholder={c.agePlaceholder}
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
                    value={generalForm.mobile}
                    onChange={(e) => setGeneralForm({ ...generalForm, mobile: e.target.value })}
                    placeholder={c.mobilePlaceholder}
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
                    value={generalForm.address}
                    onChange={(e) => setGeneralForm({ ...generalForm, address: e.target.value })}
                    placeholder={c.addressPlaceholder}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.chamberLabel}
                  </label>
                  <select
                    value={generalForm.chamber}
                    onChange={(e) => setGeneralForm({ ...generalForm, chamber: e.target.value })}
                    className={inputCls}
                  >
                    {chambers.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        {activeLang === 'bn' ? ch.bn : ch.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.dateLabel}
                  </label>
                  <input
                    type="date"
                    required
                    value={generalForm.date}
                    onChange={(e) => setGeneralForm({ ...generalForm, date: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.noteLabel}
                  </label>
                  <textarea
                    rows="3"
                    value={generalForm.note}
                    onChange={(e) => setGeneralForm({ ...generalForm, note: e.target.value })}
                    placeholder={c.notePlaceholder}
                    className={inputCls}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0e2a6e] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b439b] hover:shadow-[0_14px_28px_-10px_rgba(14,42,110,0.45)]"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>{c.submitGeneral}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleDeliverySubmit} className={cardAnimCls}>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-[#1b439b]">
                    <HeartHandshake className="h-3.5 w-3.5" />
                    {c.deliveryCardTitle}
                  </span>
                  <h2 className="mt-2 font-serif text-xl font-bold text-slate-900">
                    {c.deliveryTab}
                  </h2>
                  <p className="text-xs text-slate-500">{c.deliveryCardSub}</p>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-[#f4f7ff] px-4 py-2 text-right">
                  <div className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    {c.nextSerial}
                  </div>
                  <div className="text-lg font-extrabold text-[#0e2a6e]">{deliverySerial}</div>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={deliveryForm.patientName}
                    onChange={(e) =>
                      setDeliveryForm({ ...deliveryForm, patientName: e.target.value })
                    }
                    placeholder={c.namePlaceholder}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.ageLabel}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    required
                    value={deliveryForm.age}
                    onChange={(e) => setDeliveryForm({ ...deliveryForm, age: e.target.value })}
                    placeholder={c.agePlaceholder}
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
                    value={deliveryForm.guardianName}
                    onChange={(e) =>
                      setDeliveryForm({ ...deliveryForm, guardianName: e.target.value })
                    }
                    placeholder={c.guardianPlaceholder}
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
                    value={deliveryForm.mobile}
                    onChange={(e) => setDeliveryForm({ ...deliveryForm, mobile: e.target.value })}
                    placeholder={c.mobilePlaceholder}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    {c.addressLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={deliveryForm.address}
                    onChange={(e) => setDeliveryForm({ ...deliveryForm, address: e.target.value })}
                    placeholder={c.addressPlaceholder}
                    className={inputCls}
                  />
                </div>
              </div>

              {/* Payment Gateway Integration Box */}
              <div className="mt-6 space-y-4 rounded-2xl border border-blue-100 bg-[#f6f9ff] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold tracking-wider text-[#1b439b] uppercase">
                      {c.step2}
                    </div>
                    <div className="text-base font-extrabold text-slate-900">{c.advanceTitle}</div>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-pink-200 bg-white px-3 py-1.5 shadow-2xs">
                    <span className="text-xs font-bold text-pink-600">
                      {c.bkashPersonal}: {BKASH_NUMBER}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyBkash}
                      className="inline-flex items-center gap-1 rounded-lg bg-pink-50 px-2.5 py-1 text-[11px] font-bold text-pink-700 transition hover:bg-pink-100"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? c.copiedBtn : c.copyBtn}</span>
                    </button>
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {paymentMethods.map((pm) => {
                    const selected = deliveryForm.paymentMethod === pm.id
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() =>
                          setDeliveryForm({ ...deliveryForm, paymentMethod: pm.id })
                        }
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all ${
                          selected
                            ? 'border-[#1b439b] bg-white shadow-[0_10px_24px_-12px_rgba(27,67,155,0.45)] ring-2 ring-[#1b439b]/20'
                            : 'border-slate-200 bg-white/80 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <CreditCard
                            className={`h-4 w-4 ${
                              selected ? 'text-[#1b439b]' : 'text-slate-400'
                            }`}
                          />
                          <div>
                            <div className="text-xs font-extrabold text-slate-900">{pm.label}</div>
                            <div className="text-[10px] text-slate-500">{pm.feeLabel}</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold text-[#1b439b]">{pm.sub}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">
                      {c.methodLabel}
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={
                        deliveryForm.paymentMethod === 'bkash'
                          ? c.bkashAdvanceTag
                          : paymentMethods.find((m) => m.id === deliveryForm.paymentMethod)?.label ||
                            'bKash Advance'
                      }
                      className={`${inputCls} bg-slate-50 font-semibold text-slate-700`}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">
                      {c.trxLabel}
                    </label>
                    <input
                      type="text"
                      required={deliveryForm.paymentMethod === 'bkash'}
                      value={deliveryForm.trxId}
                      onChange={(e) =>
                        setDeliveryForm({ ...deliveryForm, trxId: e.target.value })
                      }
                      placeholder={c.trxPlaceholder}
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
                  value={deliveryForm.note}
                  onChange={(e) => setDeliveryForm({ ...deliveryForm, note: e.target.value })}
                  placeholder={c.notePlaceholder}
                  className={inputCls}
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1b439b] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0f62fe] hover:shadow-[0_14px_28px_-10px_rgba(27,67,155,0.5)]"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{c.submitDelivery}</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Sidebar: Live Receipt Card + Quick bKash Summary */}
        <aside className="space-y-4 lg:col-span-4">
          <div className={cardAnimCls}>
            <div className="flex flex-col items-center border-b border-slate-100 pb-4 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h3 className="mt-2.5 text-base font-extrabold text-slate-900">
                {c.receiptPaid}
              </h3>
              <span className="mt-0.5 text-xs font-bold text-emerald-700">{c.paidBadge}</span>
            </div>

            <dl className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">{c.receiptRef}</dt>
                <dd className="font-bold text-slate-900">{receipt.ref}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">{c.regId}</dt>
                <dd className="font-bold text-slate-900">{receipt.regId}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">{c.serialNo}</dt>
                <dd className="font-bold text-[#0e2a6e]">#{receipt.serialNo}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">{c.amount}</dt>
                <dd className="font-extrabold text-slate-900">{receipt.amount}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
                <dt className="text-slate-500">{receipt.dateText}</dt>
                <dd className="font-semibold text-slate-700">{receipt.type}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => window.print()}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-2xs transition hover:border-[#1b439b] hover:bg-blue-50/50"
            >
              <FileDown className="h-4 w-4 text-[#1b439b]" />
              <span>{c.downloadPdf}</span>
            </button>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-[#f4f7ff] p-4 text-xs text-slate-700 shadow-xs transition-all duration-300 hover:shadow-[0_14px_30px_-14px_rgba(14,42,110,0.22)]">
            <div className="font-extrabold text-[#0e2a6e]">{c.videoFeeTitle}</div>
            <p className="mt-1">
              {c.bkashPersonal}: <strong className="text-slate-900">{BKASH_NUMBER}</strong> ·{' '}
              {contactInfo?.serialPhone || '01926-576245'}
            </p>
          </div>
        </aside>
      </div>
    </main>
  )
}
