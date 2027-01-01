import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FileText,
  FlaskConical,
  Search,
  Printer,
  CalendarCheck,
  ShieldCheck,
  LogOut,
  Eye,
  EyeOff,
  X,
  KeyRound,
} from 'lucide-react'

const STORAGE_RECORDS = 'mukti_patient_records_v1'
const STORAGE_PATIENT_AUTH = 'mukti_patient_auth_v1'

const seedRecords = [
  {
    id: 'REC-101',
    regId: 'ND-2027-0001',
    patientName: 'Ayesha Rahman',
    mobile: '01711000001',
    type: 'prescription',
    title: 'Antenatal Follow-up Prescription',
    date: '2027-01-01',
    uploadedBy: 'Chamber Assistant',
    notes: 'Continue Folic Acid + Iron once daily after meal. Next checkup in 2 weeks.',
    fileName: 'prescription-jan-01.pdf',
  },
  {
    id: 'REC-102',
    regId: 'ND-2027-0001',
    patientName: 'Ayesha Rahman',
    mobile: '01711000001',
    type: 'report',
    title: 'CBC & Urine R/M/E Report',
    date: '2026-12-28',
    uploadedBy: 'Chamber Assistant',
    notes: 'Hemoglobin 11.4 g/dL. Urine clear.',
    fileName: 'cbc-urine-dec-28.jpg',
  },
]

function readPatientAuthMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_PATIENT_AUTH) || '{}')
  } catch {
    return {}
  }
}

export default function PatientPortal({ lang = 'en' }) {
  const isBn = lang === 'bn'

  const [authMap, setAuthMap] = useState(readPatientAuthMap)
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [form, setForm] = useState({
    regId: 'ND-2027-0001',
    mobile: '01711000001',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [session, setSession] = useState(null)
  const [filterType, setFilterType] = useState('all')
  const [previewDoc, setPreviewDoc] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PATIENT_AUTH, JSON.stringify(authMap))
    } catch {
      // ignore storage errors
    }
  }, [authMap])

  const records = useMemo(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_RECORDS) || 'null')
      if (Array.isArray(saved) && saved.length > 0) return saved
    } catch {
      // ignore storage errors
    }
    return seedRecords
  }, [session])

  const myRecords = useMemo(() => {
    if (!session) return []
    const qId = session.regId.trim().toLowerCase()
    const qMob = session.mobile.replace(/\D/g, '')
    return records.filter((r) => {
      const sameId = r.regId.trim().toLowerCase() === qId
      const sameMob = qMob && (r.mobile || '').replace(/\D/g, '') === qMob
      if (!sameId && !sameMob) return false
      if (filterType === 'all') return true
      return r.type === filterType
    })
  }, [session, records, filterType])

  const handleAuthSubmit = (e) => {
    e.preventDefault()
    setError('')

    const regId = form.regId.trim().toUpperCase()
    const mobile = form.mobile.replace(/\D/g, '')
    const password = form.password

    if (!regId || password.length < 6) {
      setError(
        isBn
          ? 'রেজিস্ট্রেশন আইডি এবং অন্তত ৬ অক্ষরের পাসওয়ার্ড দিন।'
          : 'Enter a Registration ID and a password (min 6 chars).'
      )
      return
    }

    const existing = authMap[regId]

    if (mode === 'register') {
      if (existing) {
        setError(
          isBn
            ? 'এই আইডিতে আগে থেকেই পাসওয়ার্ড সেট করা আছে। লগইন করুন।'
            : 'A password is already set for this ID. Please sign in.'
        )
        return
      }
      const nextMap = { ...authMap, [regId]: { mobile, password } }
      setAuthMap(nextMap)
      setSession({ regId, mobile })
      setForm((prev) => ({ ...prev, password: '' }))
      setShowPassword(false)
      return
    }

    if (!existing) {
      setError(
        isBn
          ? 'এই আইডির পাসওয়ার্ড এখনো সেট করা হয়নি। প্রথমে পাসওয়ার্ড সেট করুন।'
          : 'No password set for this ID yet. Set one first.'
      )
      return
    }

    if (existing.password !== password) {
      setError(isBn ? 'ভুল পাসওয়ার্ড। অন্য রোগীর অ্যাকাউন্টে প্রবেশ করা যাবে না।' : 'Invalid password.')
      return
    }

    setSession({ regId, mobile: existing.mobile || mobile })
    setForm((prev) => ({ ...prev, password: '' }))
    setShowPassword(false)
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <style>{`
        @keyframes portalRise {
          0% { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .portal-rise { animation: portalRise 0.45s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      {/* Header Banner */}
      <section className="portal-rise relative overflow-hidden rounded-3xl border border-sky-300/25 bg-gradient-to-br from-[#081942] via-[#0e2a6e] to-[#173f9e] p-6 text-white shadow-[0_24px_54px_-18px_rgba(9,27,71,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_30px_64px_-18px_rgba(9,27,71,0.78)] sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/30 bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-wider text-sky-200 uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              {isBn ? 'ব্যক্তিগত রোগী পোর্টাল' : 'Private Patient Portal'}
            </span>
            <h1 className="font-serif text-3xl font-extrabold sm:text-4xl">
              {isBn ? 'প্রেসক্রিপশন ও রিপোর্ট পোর্টাল' : 'Prescriptions & Reports'}
            </h1>
            <p className="max-w-2xl text-sm text-blue-100/90">
              {isBn
                ? 'নিজের রেজিস্ট্রেশন আইডি ও পাসওয়ার্ড দিয়ে লগইন করলে শুধু আপনার ফাইলই দেখা যাবে।'
                : 'Sign in with your own Registration ID and password so only your records are visible.'}
            </p>
          </div>

          {session ? (
            <button
              type="button"
              onClick={() => setSession(null)}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 hover:shadow-lg"
            >
              <LogOut className="h-4 w-4" />
              <span>{isBn ? 'লগআউট' : 'Sign out'}</span>
            </button>
          ) : (
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0e2a6e] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-50 hover:shadow-xl"
            >
              <span>{isBn ? 'অ্যাডমিন / অ্যাসিস্ট্যান্ট লগইন' : 'Admin / Assistant Sign In'}</span>
            </Link>
          )}
        </div>
      </section>

      {!session ? (
        <section className="portal-rise mx-auto max-w-lg rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_44px_-16px_rgba(14,42,110,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_28px_60px_-16px_rgba(14,42,110,0.3)] sm:p-8">
          <div className="flex gap-2 rounded-2xl bg-slate-100 p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setMode('login')
                setError('')
              }}
              className={`flex-1 rounded-xl py-2 transition-all duration-200 ${
                mode === 'login'
                  ? 'bg-[#0e2a6e] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isBn ? 'রোগী লগইন' : 'Patient Login'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register')
                setError('')
              }}
              className={`flex-1 rounded-xl py-2 transition-all duration-200 ${
                mode === 'register'
                  ? 'bg-[#0e2a6e] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isBn ? 'প্রথমবার পাসওয়ার্ড সেট' : 'Set Password'}
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700">
                {error}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700">
                {isBn ? 'রেজিস্ট্রেশন আইডি *' : 'Registration ID *'}
              </label>
              <input
                type="text"
                required
                value={form.regId}
                onChange={(e) => setForm({ ...form, regId: e.target.value })}
                placeholder="ND-2027-0001"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm shadow-2xs outline-none transition-all duration-200 focus:border-[#1b439b] focus:shadow-[0_0_0_4px_rgba(27,67,155,0.14)]"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  {isBn ? 'মোবাইল নম্বর' : 'Mobile Number'}
                </label>
                <input
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  placeholder="017XXXXXXXX"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm shadow-2xs outline-none transition-all duration-200 focus:border-[#1b439b] focus:shadow-[0_0_0_4px_rgba(27,67,155,0.14)]"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700">
                {isBn ? 'পাসওয়ার্ড *' : 'Password *'}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pr-11 pl-4 text-sm shadow-2xs outline-none transition-all duration-200 focus:border-[#1b439b] focus:shadow-[0_0_0_4px_rgba(27,67,155,0.14)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0e2a6e] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(14,42,110,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1b439b] hover:shadow-[0_18px_32px_-10px_rgba(14,42,110,0.65)] active:translate-y-0"
            >
              <KeyRound className="h-4 w-4" />
              <span>
                {mode === 'register'
                  ? isBn ? 'পাসওয়ার্ড সেট ও প্রবেশ' : 'Set Password & Enter'
                  : isBn ? 'লগইন করুন' : 'Sign In'}
              </span>
            </button>
          </form>
        </section>
      ) : (
        <section className="portal-rise space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-[0_10px_28px_-14px_rgba(14,42,110,0.2)]">
            <div className="text-sm font-bold text-slate-900">
              {isBn ? 'লগইনকৃত আইডি:' : 'Signed in as:'}{' '}
              <span className="text-[#0e2a6e]">{session.regId}</span>
            </div>
            <div className="flex gap-2">
              {[
                { key: 'all', en: 'All', bn: 'সব' },
                { key: 'prescription', en: 'Prescriptions', bn: 'প্রেসক্রিপশন' },
                { key: 'report', en: 'Reports', bn: 'রিপোর্ট' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilterType(tab.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                    filterType === tab.key
                      ? 'bg-[#0e2a6e] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:-translate-y-0.5 hover:bg-slate-200'
                  }`}
                >
                  {isBn ? tab.bn : tab.en}
                </button>
              ))}
            </div>
          </div>

          {myRecords.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              {isBn
                ? 'এই আইডির কোনো ফাইল এখনো আপলোড হয়নি।'
                : 'No prescriptions or reports uploaded for this ID yet.'}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {myRecords.map((item) => {
                const isRx = item.type === 'prescription'
                return (
                  <div
                    key={item.id}
                    className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_12px_30px_-14px_rgba(14,42,110,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_24px_48px_-14px_rgba(14,42,110,0.28)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                          isRx ? 'bg-blue-50 text-[#0e2a6e]' : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {isRx ? (
                          <FileText className="h-3.5 w-3.5" />
                        ) : (
                          <FlaskConical className="h-3.5 w-3.5" />
                        )}
                        {isRx
                          ? isBn ? 'প্রেসক্রিপশন' : 'Prescription'
                          : isBn ? 'ডায়াগনস্টিক রিপোর্ট' : 'Diagnostic Report'}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">{item.date}</span>
                    </div>

                    <h3 className="mt-3 text-base font-extrabold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.notes}</p>
                    <div className="mt-3 text-[11px] font-medium text-slate-500">
                      {item.fileName} · {item.uploadedBy}
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(item)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0e2a6e] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1b439b] hover:shadow-md"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{isBn ? 'দেখুন' : 'Preview'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewDoc(item)
                          setTimeout(() => window.print(), 120)
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-xs"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span>{isBn ? 'প্রিন্ট' : 'Print'}</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      )}

      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs">
          <div className="portal-rise w-full max-w-xl rounded-3xl bg-white p-6 shadow-[0_30px_70px_-15px_rgba(9,27,71,0.5)]">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <div className="text-xs font-bold text-[#0e2a6e] uppercase">{previewDoc.type}</div>
                <h3 className="text-lg font-extrabold text-slate-900">{previewDoc.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="rounded-xl p-1.5 text-slate-500 transition hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p>
                <strong>{isBn ? 'রোগী:' : 'Patient:'}</strong> {previewDoc.patientName} ({previewDoc.regId})
              </p>
              <p>
                <strong>{isBn ? 'তারিখ:' : 'Date:'}</strong> {previewDoc.date}
              </p>
              <p>
                <strong>{isBn ? 'নোট:' : 'Notes:'}</strong> {previewDoc.notes}
              </p>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0e2a6e] px-4 py-2 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#1b439b]"
              >
                <CalendarCheck className="h-3.5 w-3.5" />
                <span>{isBn ? 'প্রিন্ট করুন' : 'Print'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
