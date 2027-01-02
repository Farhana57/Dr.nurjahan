import { useEffect, useRef, useState } from 'react'
import {
  Upload,
  Trash2,
  FileText,
  FlaskConical,
  History,
  Lock,
  Search,
  CheckCircle2,
  LogOut,
  Eye,
  EyeOff,
  KeyRound,
  ArrowLeft,
  Mail,
  ExternalLink,
  RotateCcw,
} from 'lucide-react'

const STORAGE_RECORDS = 'mukti_patient_records_v1'
const STORAGE_AUDIT = 'mukti_record_audit_v1'
const STORAGE_ADMIN_AUTH = 'mukti_admin_auth_v1'
const MAX_FILE_BYTES = 2 * 1024 * 1024 // 2MB (localStorage-এর জন্য নিরাপদ সীমা)

const initialRecords = [
  {
    id: 'REC-101',
    regId: 'ND-2027-0001',
    patientName: 'Ayesha Rahman',
    mobile: '01711000001',
    type: 'prescription',
    title: 'Antenatal Follow-up Prescription',
    date: '2027-01-01',
    uploadedBy: 'Chamber Assistant',
    notes: 'Continue Folic Acid + Iron once daily after meal.',
    fileName: 'prescription-jan-01.pdf',
    fileMime: 'application/pdf',
    fileDataUrl: '',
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
    notes: 'Hemoglobin 11.4 g/dL.',
    fileName: 'cbc-urine-dec-28.jpg',
    fileMime: 'image/jpeg',
    fileDataUrl: '',
  },
]

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase()
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(value))
}

function readAdminAuth() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_ADMIN_AUTH) || 'null')
  } catch {
    return null
  }
}

export default function AdminDashboard({ lang = 'en' }) {
  const isBn = lang === 'bn'
  const fileInputRef = useRef(null)

  const [adminAuth, setAdminAuth] = useState(readAdminAuth)
  const [authMode, setAuthMode] = useState(() => (readAdminAuth() ? 'login' : 'setup'))

  // একদম খালি বক্স — নতুন অ্যাকাউন্ট খুললে নিজে টাইপ করে সেভ করবেন
  const [authInput, setAuthInput] = useState({
    staffLabel: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [resetInput, setResetInput] = useState({
    staffLabel: '',
    email: '',
    resetKey: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authNotice, setAuthNotice] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)

  const [uploadError, setUploadError] = useState('')
  const [uploadNotice, setUploadNotice] = useState('')

  const [search, setSearch] = useState('')
  const [records, setRecords] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_RECORDS) || 'null')
      return Array.isArray(saved) && saved.length > 0 ? saved : initialRecords
    } catch {
      return initialRecords
    }
  })

  const [auditLogs, setAuditLogs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_AUDIT) || '[]')
    } catch {
      return []
    }
  })

  const [form, setForm] = useState({
    regId: 'ND-2027-0001',
    patientName: '',
    mobile: '',
    type: 'prescription',
    title: '',
    date: new Date().toISOString().slice(0, 10),
    notes: '',
    fileName: '',
    fileMime: '',
    fileDataUrl: '',
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_AUDIT, JSON.stringify(auditLogs))
    } catch {
      // ignore storage errors
    }
  }, [auditLogs])

  const startFreshAccountSetup = () => {
    try {
      localStorage.removeItem(STORAGE_ADMIN_AUTH)
    } catch {
      // ignore storage errors
    }
    setAdminAuth(null)
    setLoggedIn(false)
    setAuthError('')
    setAuthNotice(
      isBn
        ? 'আগের অ্যাকাউন্ট মুছে ফেলা হয়েছে। এখন নতুন নাম, ইমেইল ও পাসওয়ার্ড দিয়ে অ্যাকাউন্ট খুলুন।'
        : 'Old account cleared. Enter a new name, email, and password to create an account.'
    )
    setAuthInput({ staffLabel: '', email: '', password: '', confirmPassword: '' })
    setShowPassword(false)
    setShowConfirmPassword(false)
    setAuthMode('setup')
  }

  const pushAudit = (action, item, actorLabel) => {
    const entry = {
      id: `LOG-${Date.now()}`,
      action,
      regId: item.regId,
      title: item.title,
      fileName: item.fileName,
      by: actorLabel || adminAuth?.staffLabel || 'Chamber Assistant',
      at: new Date().toLocaleString(),
    }
    setAuditLogs((prev) => [entry, ...prev].slice(0, 30))
  }

  const handleSetPassword = (e) => {
    e.preventDefault()
    setAuthError('')
    setAuthNotice('')

    const cleanName = authInput.staffLabel.trim()
    const cleanEmail = normalizeEmail(authInput.email)

    if (!cleanName) {
      setAuthError(isBn ? 'নাম দিন।' : 'Enter your name.')
      return
    }
    if (!isValidEmail(cleanEmail)) {
      setAuthError(isBn ? 'সঠিক ইমেইল ঠিকানা দিন।' : 'Enter a valid email address.')
      return
    }
    if (authInput.password.length < 6) {
      setAuthError(
        isBn ? 'পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।' : 'Password must be at least 6 characters.'
      )
      return
    }
    if (authInput.password !== authInput.confirmPassword) {
      setAuthError(isBn ? 'দুইটি পাসওয়ার্ড মিলছে না।' : 'Passwords do not match.')
      return
    }

    const saved = {
      staffLabel: cleanName,
      email: cleanEmail,
      password: authInput.password,
    }
    try {
      localStorage.setItem(STORAGE_ADMIN_AUTH, JSON.stringify(saved))
    } catch {
      // ignore storage errors
    }
    setAdminAuth(saved)
    setLoggedIn(true)
    setAuthInput({ staffLabel: '', email: '', password: '', confirmPassword: '' })
    setShowPassword(false)
    setShowConfirmPassword(false)
  }

  const handleAdminLogin = (e) => {
    e.preventDefault()
    setAuthError('')
    setAuthNotice('')

    const cleanEmail = normalizeEmail(authInput.email)
    const typedName = authInput.staffLabel.trim()

    if (!adminAuth) {
      setAuthMode('setup')
      setAuthError(isBn ? 'অ্যাডমিন অ্যাকাউন্ট সেট করা নেই।' : 'Admin account is not set up.')
      return
    }

    const savedEmail = normalizeEmail(adminAuth.email)

    // লগইনে নাম ও পাসওয়ার্ড দিয়ে আটকে দেওয়া হবে না — শুধু ইমেইল ও পাসওয়ার্ড মিললেই ঢুকবে
    if (!savedEmail || cleanEmail !== savedEmail || authInput.password !== adminAuth.password) {
      setAuthError(
        isBn
          ? 'ইমেইল বা পাসওয়ার্ড মিলছে না। অথবা "New Account" চাপুন।'
          : 'Email or password does not match. Or click "New Account".'
      )
      return
    }

    if (typedName && typedName !== adminAuth.staffLabel) {
      const updated = { ...adminAuth, staffLabel: typedName }
      try {
        localStorage.setItem(STORAGE_ADMIN_AUTH, JSON.stringify(updated))
      } catch {
        // ignore storage errors
      }
      setAdminAuth(updated)
    }

    setLoggedIn(true)
    setAuthInput((prev) => ({ ...prev, password: '' }))
    setShowPassword(false)
  }

  const handleResetPassword = (e) => {
    e.preventDefault()
    setAuthError('')
    setAuthNotice('')

    if (!adminAuth) {
      setAuthMode('setup')
      setAuthError(isBn ? 'অ্যাডমিন অ্যাকাউন্ট সেট করা নেই।' : 'Admin account is not set up.')
      return
    }

    const savedEmail = normalizeEmail(adminAuth.email)
    const inputEmail = normalizeEmail(resetInput.email)
    const requiredResetKey = String(import.meta.env.VITE_ADMIN_RESET_KEY || '').trim()

    if (!savedEmail) {
      setAuthError(
        isBn
          ? 'আগের অ্যাকাউন্টে ইমেইল সেভ করা নেই। "New Account" চাপুন।'
          : 'No email is saved on this account. Click "New Account".'
      )
      return
    }

    if (inputEmail !== savedEmail) {
      setAuthError(
        isBn
          ? 'ইমেইল মিলছে না। সেভ থাকা ইমেইল দিন।'
          : 'Email does not match the registered email.'
      )
      return
    }

    if (requiredResetKey && resetInput.resetKey.trim() !== requiredResetKey) {
      setAuthError(isBn ? 'রিসেট কোড সঠিক নয়।' : 'Invalid reset code.')
      return
    }

    if (resetInput.newPassword.length < 6) {
      setAuthError(
        isBn
          ? 'নতুন পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।'
          : 'New password must be at least 6 characters.'
      )
      return
    }

    if (resetInput.newPassword !== resetInput.confirmPassword) {
      setAuthError(isBn ? 'নতুন পাসওয়ার্ড দুটি মিলছে না।' : 'New passwords do not match.')
      return
    }

    const nextStaffLabel = resetInput.staffLabel.trim() || adminAuth.staffLabel

    const updated = {
      ...adminAuth,
      staffLabel: nextStaffLabel,
      email: savedEmail,
      password: resetInput.newPassword,
    }

    try {
      localStorage.setItem(STORAGE_ADMIN_AUTH, JSON.stringify(updated))
    } catch {
      // ignore storage errors
    }

    setAdminAuth(updated)
    pushAudit(
      'PASSWORD_RESET',
      { regId: 'AUTH', title: 'Password reset via email verification', fileName: '-' },
      updated.staffLabel
    )

    setAuthInput({
      staffLabel: '',
      email: '',
      password: '',
      confirmPassword: '',
    })
    setResetInput({
      staffLabel: '',
      email: '',
      resetKey: '',
      newPassword: '',
      confirmPassword: '',
    })
    setShowPassword(false)
    setShowConfirmPassword(false)
    setAuthMode('login')
    setAuthNotice(
      isBn
        ? 'ইমেইল যাচাই হয়েছে ও নতুন পাসওয়ার্ড সেট হয়েছে। এখন লগইন করুন।'
        : 'Email verified and password updated. Please sign in.'
    )
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    setUploadError('')
    setUploadNotice('')

    if (!file) {
      setForm((prev) => ({ ...prev, fileName: '', fileMime: '', fileDataUrl: '' }))
      return
    }

    if (file.size > MAX_FILE_BYTES) {
      setUploadError(
        isBn
          ? 'ফাইলটি ২ MB-এর বড়। ছোট PDF/ছবি দিন।'
          : 'File exceeds 2 MB. Choose a smaller PDF/image.'
      )
      e.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        fileName: file.name,
        fileMime: file.type || 'application/octet-stream',
        fileDataUrl: String(reader.result || ''),
      }))
    }
    reader.onerror = () => {
      setUploadError(isBn ? 'ফাইল পড়া যাচ্ছে না।' : 'Could not read the selected file.')
    }
    reader.readAsDataURL(file)
  }

  const handleUpload = (e) => {
    e.preventDefault()
    setUploadError('')
    setUploadNotice('')

    if (!form.regId.trim() || !form.title.trim()) {
      setUploadError(
        isBn ? 'রেজিস্ট্রেশন আইডি ও শিরোনাম দিন।' : 'Registration ID and title are required.'
      )
      return
    }

    const newItem = {
      id: `REC-${Date.now()}`,
      regId: form.regId.trim().toUpperCase(),
      patientName: form.patientName.trim() || 'Patient',
      mobile: form.mobile.trim(),
      type: form.type,
      title: form.title.trim(),
      date: form.date,
      uploadedBy: adminAuth?.staffLabel || 'Chamber Assistant',
      notes: form.notes.trim() || 'Updated by chamber assistant.',
      fileName: form.fileName || `${form.type}-${form.date}.pdf`,
      fileMime: form.fileMime || 'application/pdf',
      fileDataUrl: form.fileDataUrl || '',
    }

    const nextRecords = [newItem, ...records]
    try {
      localStorage.setItem(STORAGE_RECORDS, JSON.stringify(nextRecords))
    } catch {
      setUploadError(
        isBn
          ? 'ব্রাউজার স্টোরেজ পূর্ণ হয়ে গেছে। পুরনো রেকর্ড মুছুন বা ছোট ফাইল দিন।'
          : 'Browser storage quota exceeded. Delete old records or use a smaller file.'
      )
      return
    }

    setRecords(nextRecords)
    pushAudit('UPLOADED', newItem)
    setForm((prev) => ({
      ...prev,
      title: '',
      notes: '',
      fileName: '',
      fileMime: '',
      fileDataUrl: '',
    }))
    if (fileInputRef.current) fileInputRef.current.value = ''
    setUploadNotice(isBn ? 'রেকর্ড সফলভাবে আপলোড ও সেভ হয়েছে।' : 'Record uploaded and saved.')
  }

  const handleDelete = (item) => {
    const ok = window.confirm(
      isBn
        ? `"${item.title}" ফাইলটি কি স্থায়ীভাবে মুছে ফেলতে চান?`
        : `Delete "${item.title}" from this patient's records?`
    )
    if (!ok) return
    const nextRecords = records.filter((r) => r.id !== item.id)
    try {
      localStorage.setItem(STORAGE_RECORDS, JSON.stringify(nextRecords))
    } catch {
      // ignore storage errors
    }
    setRecords(nextRecords)
    pushAudit('DELETED', item)
  }

  const filtered = records.filter((r) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      r.regId.toLowerCase().includes(q) ||
      r.patientName.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q) ||
      (r.mobile || '').includes(q)
    )
  })

  if (!loggedIn) {
    const isSetup = authMode === 'setup' || !adminAuth
    const isReset = !isSetup && authMode === 'reset'
    const hasResetKey = Boolean(String(import.meta.env.VITE_ADMIN_RESET_KEY || '').trim())

    return (
      <main className="mx-auto max-w-md px-4 py-14">
        <style>{`
          @keyframes adminRise {
            0% { opacity: 0; transform: translateY(18px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .admin-rise { animation: adminRise 0.45s cubic-bezier(0.22, 1, 0.36, 1) both; }
        `}</style>

        <div className="admin-rise rounded-3xl border border-sky-300/25 bg-gradient-to-b from-[#0e2a6e] to-[#081942] p-7 text-white shadow-[0_26px_60px_-16px_rgba(9,27,71,0.75)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_34px_70px_-16px_rgba(9,27,71,0.88)]">
          <div className="flex items-center justify-between gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-sky-300 shadow-inner">
              {isReset ? (
                <KeyRound className="h-5 w-5" />
              ) : isSetup ? (
                <Mail className="h-5 w-5" />
              ) : (
                <Lock className="h-5 w-5" />
              )}
            </span>

            {!isSetup && (
              <button
                type="button"
                onClick={startFreshAccountSetup}
                className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-sky-100 transition hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isBn ? 'নতুন অ্যাকাউন্ট' : 'New Account'}</span>
              </button>
            )}
          </div>

          <h1 className="mt-4 font-serif text-2xl font-bold">
            {isSetup
              ? isBn ? 'নতুন অ্যাকাউন্ট খুলুন' : 'Create Admin Account'
              : isReset
                ? isBn ? 'ইমেইল দিয়ে পাসওয়ার্ড রিসেট' : 'Reset Password via Email'
                : isBn ? 'অ্যাডমিন লগইন' : 'Admin Sign In'}
          </h1>

          <p className="mt-1 text-xs text-blue-100/85">
            {isSetup
              ? isBn
                ? 'নিজের নাম, ইমেইল ও পাসওয়ার্ড দিয়ে অ্যাকাউন্ট সেভ করুন।'
                : 'Save your name, email, and password to unlock the dashboard.'
              : isReset
                ? isBn
                  ? 'আগে সেভ করা ইমেইল মিলিয়ে নতুন পাসওয়ার্ড দিন।'
                  : 'Verify your registered email to set a new password.'
                : isBn
                  ? 'ইমেইল ও পাসওয়ার্ড দিয়ে প্রবেশ করুন (নাম ঐচ্ছিক)।'
                  : 'Sign in with email and password (name is optional).'}
          </p>

          {authError && (
            <div className="mt-4 rounded-xl border border-rose-300/40 bg-rose-500/20 px-3.5 py-2.5 text-xs font-bold text-rose-100">
              {authError}
            </div>
          )}

          {authNotice && (
            <div className="mt-4 rounded-xl border border-emerald-300/40 bg-emerald-500/20 px-3.5 py-2 text-xs font-bold text-emerald-100">
              {authNotice}
            </div>
          )}

          {isReset ? (
            <form onSubmit={handleResetPassword} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                  {isBn ? 'নাম (ঐচ্ছিক)' : 'Name (optional)'}
                </label>
                <input
                  type="text"
                  autoComplete="off"
                  value={resetInput.staffLabel}
                  onChange={(e) => setResetInput({ ...resetInput, staffLabel: e.target.value })}
                  placeholder="Chamber Assistant"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white outline-none transition focus:border-sky-300 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                  {isBn ? 'সেভ করা ইমেইল *' : 'Registered Email *'}
                </label>
                <input
                  type="email"
                  required
                  autoComplete="off"
                  value={resetInput.email}
                  onChange={(e) => setResetInput({ ...resetInput, email: e.target.value })}
                  placeholder="staff@example.com"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white outline-none transition focus:border-sky-300 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)]"
                />
              </div>

              {hasResetKey && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                    {isBn ? 'রিসেট কোড *' : 'Reset Code *'}
                  </label>
                  <input
                    type="password"
                    required
                    value={resetInput.resetKey}
                    onChange={(e) => setResetInput({ ...resetInput, resetKey: e.target.value })}
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white outline-none transition focus:border-sky-300 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)]"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                  {isBn ? 'নতুন পাসওয়ার্ড *' : 'New Password *'}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
                    value={resetInput.newPassword}
                    onChange={(e) => setResetInput({ ...resetInput, newPassword: e.target.value })}
                    placeholder="••••••"
                    className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pr-11 pl-4 text-sm text-white outline-none transition focus:border-sky-300 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-sky-200 transition hover:bg-white/10 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                  {isBn ? 'নতুন পাসওয়ার্ড নিশ্চিত করুন *' : 'Confirm New Password *'}
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
                    value={resetInput.confirmPassword}
                    onChange={(e) =>
                      setResetInput({ ...resetInput, confirmPassword: e.target.value })
                    }
                    placeholder="••••••"
                    className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pr-11 pl-4 text-sm text-white outline-none transition focus:border-sky-300 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-sky-200 transition hover:bg-white/10 hover:text-white"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0e2a6e] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-50 hover:shadow-xl active:translate-y-0"
              >
                {isBn ? 'ইমেইল ভেরিফাই ও রিসেট' : 'Verify Email & Reset'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthError('')
                  setAuthMode('login')
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-sky-200 transition hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{isBn ? 'লগইনে ফিরুন' : 'Back to Sign In'}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={isSetup ? handleSetPassword : handleAdminLogin} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                  {isSetup
                    ? isBn ? 'নাম *' : 'Name *'
                    : isBn ? 'নাম (ঐচ্ছিক)' : 'Name (optional)'}
                </label>
                <input
                  type="text"
                  required={isSetup}
                  autoComplete="off"
                  value={authInput.staffLabel}
                  onChange={(e) => setAuthInput({ ...authInput, staffLabel: e.target.value })}
                  placeholder="Chamber Assistant"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white outline-none transition focus:border-sky-300 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                  {isBn ? 'ইমেইল ঠিকানা *' : 'Email Address *'}
                </label>
                <input
                  type="email"
                  required
                  autoComplete="off"
                  value={authInput.email}
                  onChange={(e) => setAuthInput({ ...authInput, email: e.target.value })}
                  placeholder="staff@example.com"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white outline-none transition focus:border-sky-300 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                  {isBn ? 'পাসওয়ার্ড *' : 'Password *'}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete={isSetup ? 'new-password' : 'current-password'}
                    value={authInput.password}
                    onChange={(e) => setAuthInput({ ...authInput, password: e.target.value })}
                    placeholder="••••••"
                    className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pr-11 pl-4 text-sm text-white outline-none transition focus:border-sky-300 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-sky-200 transition hover:bg-white/10 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {isSetup && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sky-200">
                    {isBn ? 'পাসওয়ার্ড নিশ্চিত করুন *' : 'Confirm Password *'}
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      value={authInput.confirmPassword}
                      onChange={(e) =>
                        setAuthInput({ ...authInput, confirmPassword: e.target.value })
                      }
                      placeholder="••••••"
                      className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pr-11 pl-4 text-sm text-white outline-none transition focus:border-sky-300 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-sky-200 transition hover:bg-white/10 hover:text-white"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0e2a6e] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-50 hover:shadow-xl active:translate-y-0"
              >
                {isSetup
                  ? isBn ? 'অ্যাকাউন্ট সেভ ও প্রবেশ' : 'Save Account & Enter'
                  : isBn ? 'লগইন করুন' : 'Sign In'}
              </button>

              {!isSetup && (
                <button
                  type="button"
                  onClick={() => {
                    setAuthError('')
                    setAuthNotice('')
                    setAuthMode('reset')
                  }}
                  className="w-full text-center text-xs font-semibold text-sky-200 underline-offset-4 transition hover:text-white hover:underline"
                >
                  {isBn
                    ? 'পাসওয়ার্ড ভুলে গেছেন? ইমেইল দিয়ে রিসেট করুন'
                    : 'Forgot password? Reset via email'}
                </button>
              )}
            </form>
          )}
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <style>{`
        @keyframes adminRise {
          0% { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .admin-rise { animation: adminRise 0.45s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      <section className="admin-rise rounded-3xl border border-sky-300/25 bg-gradient-to-r from-[#081942] via-[#0e2a6e] to-[#173f9e] p-6 text-white shadow-[0_22px_50px_-16px_rgba(9,27,71,0.65)] transition-all duration-300 hover:-translate-y-0.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold tracking-wider text-sky-200 uppercase">
              {adminAuth?.staffLabel || 'Chamber Assistant'}
              {adminAuth?.email ? ` · ${adminAuth.email}` : ''}
            </div>
            <h1 className="font-serif text-2xl font-extrabold sm:text-3xl">
              {isBn ? 'রোগীর প্রেসক্রিপশন ও রিপোর্ট ম্যানেজমেন্ট' : 'Patient Records Management'}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-3.5 py-1 text-xs font-bold text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isBn ? 'লকড ও সুরক্ষিত' : 'Password Protected'}
            </span>
            <button
              type="button"
              onClick={() => {
                setLoggedIn(false)
                setAuthMode('login')
                setAuthError('')
                setAuthNotice('')
                setAuthInput({ staffLabel: '', email: '', password: '', confirmPassword: '' })
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{isBn ? 'লক করুন' : 'Lock'}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleUpload}
          className="admin-rise space-y-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_16px_38px_-16px_rgba(14,42,110,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_26px_54px_-16px_rgba(14,42,110,0.28)] lg:col-span-5"
        >
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
            <Upload className="h-4 w-4 text-[#0e2a6e]" />
            <span>{isBn ? 'নতুন ফাইল আপলোড করুন' : 'Upload New Record'}</span>
          </div>

          {uploadError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700">
              {uploadError}
            </div>
          )}

          {uploadNotice && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700">
              {uploadNotice}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {isBn ? 'রেজিস্ট্রেশন আইডি *' : 'Registration ID *'}
              </label>
              <input
                type="text"
                required
                value={form.regId}
                onChange={(e) => setForm({ ...form, regId: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-[#0e2a6e] focus:shadow-[0_0_0_4px_rgba(14,42,110,0.12)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {isBn ? 'ধরন' : 'Type'}
              </label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-[#0e2a6e] focus:shadow-[0_0_0_4px_rgba(14,42,110,0.12)]"
              >
                <option value="prescription">{isBn ? 'প্রেসক্রিপশন' : 'Prescription'}</option>
                <option value="report">{isBn ? 'ডায়াগনস্টিক রিপোর্ট' : 'Diagnostic Report'}</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {isBn ? 'রোগীর নাম' : 'Patient Name'}
              </label>
              <input
                type="text"
                value={form.patientName}
                onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                placeholder="Ayesha Rahman"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-[#0e2a6e] focus:shadow-[0_0_0_4px_rgba(14,42,110,0.12)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {isBn ? 'তারিখ' : 'Date'}
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-[#0e2a6e] focus:shadow-[0_0_0_4px_rgba(14,42,110,0.12)]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              {isBn ? 'শিরোনাম *' : 'Title *'}
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder={isBn ? 'যেমন: ফলো-আপ প্রেসক্রিপশন' : 'e.g., Follow-up Prescription'}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-[#0e2a6e] focus:shadow-[0_0_0_4px_rgba(14,42,110,0.12)]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              {isBn ? 'ফাইল (PDF / JPG / PNG, সর্বোচ্চ ২ MB)' : 'File (PDF / JPG / PNG, max 2 MB)'}
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-600"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              {isBn ? 'নোট / নির্দেশনা' : 'Notes'}
            </label>
            <textarea
              rows="2"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-[#0e2a6e] focus:shadow-[0_0_0_4px_rgba(14,42,110,0.12)]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#0e2a6e] px-4 py-2.5 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(14,42,110,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1b439b] hover:shadow-[0_18px_32px_-10px_rgba(14,42,110,0.65)] active:translate-y-0"
          >
            {isBn ? 'আপলোড ও সেভ করুন' : 'Upload & Save Record'}
          </button>
        </form>

        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-[0_10px_26px_-14px_rgba(14,42,110,0.18)] transition focus-within:border-[#0e2a6e] focus-within:shadow-[0_0_0_4px_rgba(14,42,110,0.1)]">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isBn ? 'ID, নাম বা শিরোনাম দিয়ে খুঁজুন...' : 'Search by Reg ID, name, or title...'
              }
              className="w-full text-sm outline-none"
            />
          </div>

          <div className="space-y-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_10px_26px_-14px_rgba(14,42,110,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_42px_-14px_rgba(14,42,110,0.26)]"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef3ff] text-[#0e2a6e] transition group-hover:scale-105">
                    {item.type === 'prescription' ? (
                      <FileText className="h-4 w-4" />
                    ) : (
                      <FlaskConical className="h-4 w-4" />
                    )}
                  </span>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">{item.title}</div>
                    <div className="text-xs text-slate-500">
                      {item.regId} · {item.patientName} · {item.date} · {item.fileName}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {item.fileDataUrl && (
                    <a
                      href={item.fileDataUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#0e2a6e] transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-100"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{isBn ? 'দেখুন' : 'View'}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-100 hover:shadow-sm"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{isBn ? 'ডিলিট' : 'Delete'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_10px_26px_-14px_rgba(14,42,110,0.16)]">
            <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-slate-700 uppercase">
              <History className="h-4 w-4 text-[#0e2a6e]" />
              <span>{isBn ? 'সাম্প্রতিক অ্যাক্টিভিটি লগ' : 'Recent Activity Log'}</span>
            </div>
            {auditLogs.length === 0 ? (
              <p className="mt-2 text-xs text-slate-400">
                {isBn ? 'এখনো কোনো আপলোড বা ডিলিট লগ নেই।' : 'No upload/delete actions yet.'}
              </p>
            ) : (
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                {auditLogs.slice(0, 6).map((log) => (
                  <li
                    key={log.id}
                    className="flex justify-between gap-2 border-t border-slate-100 pt-1.5"
                  >
                    <span>
                      <strong>{log.action}</strong> · {log.regId} · {log.title}
                    </span>
                    <span className="shrink-0 text-slate-400">{log.at}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
