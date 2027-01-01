import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Menu,
  X,
  CalendarCheck,
  ChevronDown,
  Building2,
  BookOpen,
  Star,
  HelpCircle,
  Stethoscope,
  HeartHandshake,
  UserCheck,
  Shield,
} from 'lucide-react'
import { contactInfo, uiText } from '../data/mockData'

export default function Navbar({ lang = 'en', setLang }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null) // 'explore' | 'care' | null
  const [mobileGroups, setMobileGroups] = useState({ explore: true, care: true })

  const navRef = useRef(null)
  const leaveTimerRef = useRef(null)
  const { pathname, hash } = useLocation()
  const activeLang = lang === 'bn' ? 'bn' : 'en'
  const t = uiText?.[activeLang] || {}

  const exploreItems = [
    {
      to: '/#chambers',
      hash: '#chambers',
      label: activeLang === 'bn' ? 'চেম্বার' : 'Chambers',
      sub: activeLang === 'bn' ? 'ইবনে সিনা ও দড়াটানা' : 'Ibn Sina & Daratana',
      icon: Building2,
    },
    {
      to: '/stories',
      label: activeLang === 'bn' ? 'স্টোরিজ' : 'Stories',
      sub: activeLang === 'bn' ? 'কেস স্টাডি ও অভিজ্ঞতা' : 'Case studies & recovery',
      icon: BookOpen,
    },
    {
      to: '/#reviews',
      hash: '#reviews',
      label: activeLang === 'bn' ? 'মতামত' : 'Reviews',
      sub: activeLang === 'bn' ? 'রোগীর মতামত' : 'Patient feedback',
      icon: Star,
    },
    {
      to: '/#faq',
      hash: '#faq',
      label: activeLang === 'bn' ? 'জিজ্ঞাসা' : 'FAQ',
      sub: activeLang === 'bn' ? 'সিরিয়াল ও বিকাশ গাইড' : 'Serial & bKash FAQ',
      icon: HelpCircle,
    },
  ]

  const careItems = [
    {
      to: '/book',
      label: activeLang === 'bn' ? 'অ্যাপয়েন্টমেন্ট' : 'Appointments',
      sub: activeLang === 'bn' ? 'চেম্বার ও ৳৮০০ ভিডিও' : 'Chamber & ৳800 video',
      icon: Stethoscope,
    },
    {
      to: '/normal-delivery',
      label: activeLang === 'bn' ? 'নরমাল ডেলিভারি' : 'Normal Delivery',
      sub: activeLang === 'bn' ? 'রেজিস্ট্রেশন ও প্রজেক্ট' : 'Maternity project',
      icon: HeartHandshake,
    },
    {
      to: '/portal',
      label: activeLang === 'bn' ? 'পেশেন্ট পোর্টাল' : 'Patient Portal',
      sub: activeLang === 'bn' ? 'রিপোর্ট ও ফলো-আপ' : 'Records & follow-up',
      icon: UserCheck,
    },
    {
      to: '/admin',
      label: activeLang === 'bn' ? 'অ্যাডমিন' : 'Admin',
      sub: activeLang === 'bn' ? 'সিরিয়াল ম্যানেজমেন্ট' : 'Manage bookings',
      icon: Shield,
    },
  ]

  const clearLeaveTimer = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
  }

  const handleGroupEnter = (key) => {
    clearLeaveTimer()
    setOpenDropdown(key)
  }

  const handleGroupLeave = () => {
    clearLeaveTimer()
    leaveTimerRef.current = setTimeout(() => {
      setOpenDropdown(null)
    }, 160)
  }

  useEffect(() => {
    let rafId = null
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled((prev) => {
          if (!prev && y > 72) return true
          if (prev && y < 24) return false
          return prev
        })
        rafId = null
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    const onDocClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null)
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      clearLeaveTimer()
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  useEffect(() => {
    clearLeaveTimer()
    setOpenDropdown(null)
    setMenuOpen(false)

    if (!hash) return
    const targetId = hash.replace('#', '')
    let attempts = 0
    let rafId = null

    const tryScroll = () => {
      const el = document.getElementById(targetId)
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 110
        window.scrollTo({ top: Math.max(0, y), behavior: 'auto' })
        return
      }
      attempts += 1
      if (attempts < 12) {
        rafId = requestAnimationFrame(tryScroll)
      }
    }

    rafId = requestAnimationFrame(tryScroll)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [pathname, hash])

  const closeMenu = () => {
    clearLeaveTimer()
    setMenuOpen(false)
    setOpenDropdown(null)
  }

  const isExploreActive = exploreItems.some((item) =>
    item.hash ? pathname === '/' && hash === item.hash : pathname === item.to
  )
  const isCareActive = careItems.some((item) => pathname === item.to)

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full transition-[box-shadow] duration-200"
    >
      <style>{`
        @keyframes navDropReveal {
          0% { opacity: 0; transform: translateY(8px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .nav-drop-anim {
          animation: navDropReveal 0.2s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Top Utility Strip */}
      <div
        className={`overflow-hidden border-b border-sky-300/20 bg-gradient-to-r from-[#081942] via-[#0e2a6e] to-[#163d96] text-xs font-medium tracking-wide text-blue-100 transition-[max-height,opacity] duration-200 ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-14 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-1.5 text-white">
            <MapPin className="h-3.5 w-3.5 text-sky-300" />
            <span>{activeLang === 'bn' ? 'যশোর, বাংলাদেশ' : 'Jashore, Bangladesh'}</span>
          </div>

          <div className="hidden items-center gap-1.5 sm:flex">
            <Clock className="h-3.5 w-3.5 text-sky-300" />
            <span>
              {activeLang === 'bn'
                ? 'শনি - বৃহস্পতি · সকাল ১০:০০ - রাত ৮:০০ · শুক্রবার বন্ধ'
                : 'Sat - Thu · 10:00 AM - 8:00 PM · Friday Off'}
            </span>
          </div>

          <div className="flex items-center gap-4 text-white">
            <a
              href={`tel:${contactInfo.serialPhone.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-sky-300"
            >
              <Phone className="h-3.5 w-3.5 text-sky-300" />
              <span>{contactInfo.serialPhone}</span>
            </a>
            <a
              href={`https://wa.me/88${contactInfo.whatsappPhone.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-sky-300"
            >
              <MessageCircle className="h-3.5 w-3.5 text-sky-300" />
              <span>{contactInfo.whatsappPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Pill Bar */}
      <div
        className={`mx-auto transition-[max-width,padding] duration-200 ${
          scrolled ? 'max-w-7xl px-3 pt-2 sm:px-5' : 'max-w-7xl px-3 pt-3 sm:px-6'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 border border-sky-300/30 bg-gradient-to-r from-[#0b235c] via-[#153c94] to-[#0d2d75] text-white shadow-[0_18px_42px_-12px_rgba(9,27,71,0.65)] backdrop-blur-md transition-[border-radius,padding,box-shadow] duration-200 ${
            scrolled
              ? 'rounded-full px-5 py-2.5'
              : 'rounded-3xl px-5 py-3.5 sm:px-7'
          }`}
        >
          {/* Brand */}
          <Link to="/" onClick={closeMenu} className="group flex shrink-0 items-center gap-3">
            <span
              className={`flex shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 font-serif font-bold text-white transition-[width,height,background-color,color,transform] duration-200 group-hover:scale-105 group-hover:bg-white group-hover:text-[#0e2a6e] ${
                scrolled ? 'h-10 w-10 text-lg' : 'h-11 w-11 text-xl'
              }`}
            >
              N
            </span>
            <div className="leading-tight whitespace-nowrap">
              <div
                className={`font-serif font-semibold tracking-tight transition-[font-size] duration-200 ${
                  scrolled ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
                }`}
              >
                Dr. Nurjahan <span className="italic font-normal text-sky-200">(Mukti)</span>
              </div>
              <div
                className={`overflow-hidden text-[9px] font-semibold tracking-[0.2em] text-sky-200/85 uppercase transition-[max-height,opacity] duration-200 ${
                  scrolled ? 'max-h-0 opacity-0' : 'max-h-5 opacity-100'
                }`}
              >
                Gynae &amp; Obs · Jashore
              </div>
            </div>
          </Link>

          {/* Desktop 5-Item Nav */}
          <nav className="hidden items-center gap-2 lg:flex" aria-label="Main navigation">
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) =>
                `group relative rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isActive && !hash
                    ? 'bg-white/15 text-white'
                    : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <span>{activeLang === 'bn' ? 'হোম' : 'Home'}</span>
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenu}
              className={({ isActive }) =>
                `group relative rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <span>{activeLang === 'bn' ? 'পরিচিতি' : 'About'}</span>
            </NavLink>

            {/* Dropdown 1: Explore */}
            <div
              className="relative"
              onMouseEnter={() => handleGroupEnter('explore')}
              onMouseLeave={handleGroupLeave}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'explore'}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'explore' ? null : 'explore'))
                }
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isExploreActive || openDropdown === 'explore'
                    ? 'bg-white/15 text-white'
                    : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{activeLang === 'bn' ? 'চেম্বার ও তথ্য' : 'Explore'}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    openDropdown === 'explore' ? 'rotate-180 text-sky-300' : ''
                  }`}
                />
              </button>

              {openDropdown === 'explore' && (
                <div className="nav-drop-anim absolute top-full left-0 z-50 pt-2">
                  <div className="w-72 rounded-2xl border border-slate-200/90 bg-white p-2 text-slate-800 shadow-[0_24px_50px_-14px_rgba(9,27,71,0.38)]">
                    {exploreItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={closeMenu}
                          className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-[#f2f6ff]"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef3ff] text-[#153c94] transition group-hover:bg-[#153c94] group-hover:text-white">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <div className="text-sm font-bold text-slate-900">{item.label}</div>
                            <div className="text-xs text-slate-500">{item.sub}</div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown 2: Services */}
            <div
              className="relative"
              onMouseEnter={() => handleGroupEnter('care')}
              onMouseLeave={handleGroupLeave}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'care'}
                onClick={() => setOpenDropdown((prev) => (prev === 'care' ? null : 'care'))}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isCareActive || openDropdown === 'care'
                    ? 'bg-white/15 text-white'
                    : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{activeLang === 'bn' ? 'সেবা ও পোর্টাল' : 'Services'}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    openDropdown === 'care' ? 'rotate-180 text-sky-300' : ''
                  }`}
                />
              </button>

              {openDropdown === 'care' && (
                <div className="nav-drop-anim absolute top-full left-0 z-50 pt-2">
                  <div className="w-72 rounded-2xl border border-slate-200/90 bg-white p-2 text-slate-800 shadow-[0_24px_50px_-14px_rgba(9,27,71,0.38)]">
                    {careItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={closeMenu}
                          className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-[#f2f6ff]"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef3ff] text-[#153c94] transition group-hover:bg-[#153c94] group-hover:text-white">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <div className="text-sm font-bold text-slate-900">{item.label}</div>
                            <div className="text-xs text-slate-500">{item.sub}</div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) =>
                `rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <span>{activeLang === 'bn' ? 'যোগাযোগ' : 'Contact'}</span>
            </NavLink>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <div className="flex shrink-0 items-center rounded-full border border-white/25 bg-white/10 p-0.5 text-xs font-semibold whitespace-nowrap">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-3 py-1 transition-colors duration-150 ${
                  activeLang === 'en'
                    ? 'bg-white text-[#0e2a6e] shadow-sm'
                    : 'text-blue-100 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`rounded-full px-3 py-1 transition-colors duration-150 ${
                  activeLang === 'bn'
                    ? 'bg-white text-[#0e2a6e] shadow-sm'
                    : 'text-blue-100 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>

            <Link
              to="/book"
              onClick={closeMenu}
              className="group relative inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-full bg-white px-5 py-2.5 text-xs font-bold whitespace-nowrap text-[#0e2a6e] shadow-md transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#dbeafe] hover:shadow-lg active:translate-y-0 sm:text-sm"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-blue-400/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
              <CalendarCheck className="relative h-4 w-4 shrink-0" />
              <span className="relative">{t.bookCta || 'Book a serial'}</span>
            </Link>
          </div>

          {/* Mobile / Tablet Toggle */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLang(activeLang === 'en' ? 'bn' : 'en')}
              className="rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white transition hover:bg-white hover:text-[#0e2a6e]"
            >
              {activeLang === 'en' ? 'বাংলা' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white transition hover:bg-white/20"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        <div
          className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out lg:hidden ${
            menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="min-h-0">
            <div className="mt-2 space-y-1.5 rounded-3xl border border-sky-300/25 bg-[#0e2a6e]/98 p-3.5 text-white shadow-xl backdrop-blur-md">
              <NavLink
                to="/"
                end
                onClick={closeMenu}
                className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-blue-100 hover:bg-white/10 hover:text-white"
              >
                {activeLang === 'bn' ? 'হোম' : 'Home'}
              </NavLink>
              <NavLink
                to="/about"
                onClick={closeMenu}
                className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-blue-100 hover:bg-white/10 hover:text-white"
              >
                {activeLang === 'bn' ? 'পরিচিতি' : 'About'}
              </NavLink>

              <div className="rounded-2xl bg-white/5 p-1">
                <button
                  type="button"
                  onClick={() =>
                    setMobileGroups((prev) => ({ ...prev, explore: !prev.explore }))
                  }
                  className="flex w-full items-center justify-between px-3 py-2 text-xs font-bold tracking-wider text-sky-200 uppercase"
                >
                  <span>{activeLang === 'bn' ? 'চেম্বার ও তথ্য' : 'Explore'}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileGroups.explore ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileGroups.explore && (
                  <div className="space-y-0.5 pb-1">
                    {exploreItems.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={closeMenu}
                        className="block rounded-xl px-3.5 py-2 text-sm text-blue-100 hover:bg-white/10 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-white/5 p-1">
                <button
                  type="button"
                  onClick={() => setMobileGroups((prev) => ({ ...prev, care: !prev.care }))}
                  className="flex w-full items-center justify-between px-3 py-2 text-xs font-bold tracking-wider text-sky-200 uppercase"
                >
                  <span>{activeLang === 'bn' ? 'সেবা ও পোর্টাল' : 'Services'}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileGroups.care ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileGroups.care && (
                  <div className="space-y-0.5 pb-1">
                    {careItems.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={closeMenu}
                        className="block rounded-xl px-3.5 py-2 text-sm text-blue-100 hover:bg-white/10 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <NavLink
                to="/contact"
                onClick={closeMenu}
                className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-blue-100 hover:bg-white/10 hover:text-white"
              >
                {activeLang === 'bn' ? 'যোগাযোগ' : 'Contact'}
              </NavLink>

              <div className="mt-2 border-t border-white/15 pt-3">
                <Link
                  to="/book"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-[#0e2a6e] transition hover:bg-blue-50"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>{t.bookCta || 'Book a serial'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
