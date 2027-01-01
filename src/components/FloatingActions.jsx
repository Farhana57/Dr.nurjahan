import { useEffect, useState } from 'react'
import { Phone, MessageCircle, ArrowUp, ChevronDown } from 'lucide-react'
import { contactInfo } from '../data/mockData'

const FB_PAGE_URL = 'https://www.facebook.com/share/1ARPMk9dPY/'

export default function FloatingActions() {
  const [scrollY, setScrollY] = useState(0)
  const [progress, setProgress] = useState(0)

  const serialNumber = contactInfo?.serialPhone || '01926-576245'
  const whatsappNumber = contactInfo?.whatsappPhone || '01601874467'

  const telHref = `tel:${serialNumber.replace(/[^0-9+]/g, '')}`
  const waHref = `https://wa.me/88${whatsappNumber.replace(/[^0-9]/g, '')}`

  useEffect(() => {
    const updateScroll = () => {
      const currentY = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight
      setScrollY(currentY)
      setProgress(docHeight > 0 ? Math.min(100, Math.round((currentY / docHeight) * 100)) : 0)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  const handleScrollAction = () => {
    if (scrollY > 260) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      const chambersEl = document.getElementById('chambers')
      if (chambersEl) {
        chambersEl.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
      }
    }
  }

  const radius = 19
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (progress / 100) * circumference

  return (
    <>
      {/* Left Floating Scroll Button */}
      <div className="fixed bottom-5 left-4 z-50 sm:left-6">
        <button
          type="button"
          onClick={handleScrollAction}
          aria-label={scrollY > 260 ? 'Scroll to top' : 'Scroll down to chambers'}
          className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-[#0e2a6e] shadow-[0_12px_28px_-8px_rgba(14,42,110,0.28)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#1b439b] hover:bg-[#0e2a6e] hover:text-white active:scale-95"
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="2.5"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#1b439b"
              strokeWidth="2.5"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              className="transition-all duration-150 group-hover:stroke-sky-300"
            />
          </svg>

          {scrollY > 260 ? (
            <ArrowUp className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          ) : (
            <ChevronDown className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          )}

          <span className="pointer-events-none absolute left-14 hidden rounded-full bg-[#0e2a6e] px-3 py-1 text-[11px] font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 sm:block">
            {scrollY > 260 ? `Top · ${progress}%` : 'Scroll to Chambers'}
          </span>
        </button>
      </div>

      {/* Right Floating Contact Stack: Facebook, WhatsApp, Direct Call */}
      <div className="fixed right-4 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-6">
        {/* Facebook Page */}
        <a
          href={FB_PAGE_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Visit Facebook Page"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-[0_12px_26px_-8px_rgba(24,119,242,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#0f62d6] active:scale-95"
        >
          <span className="font-sans text-xl font-extrabold leading-none">f</span>
          <span className="pointer-events-none absolute right-14 hidden rounded-full bg-[#0e2a6e] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
            Facebook Page
          </span>
        </a>

        {/* WhatsApp */}
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          aria-label={`Chat on WhatsApp (${whatsappNumber})`}
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#22c55e] text-white shadow-[0_12px_26px_-8px_rgba(34,197,94,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#16a34a] active:scale-95"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="pointer-events-none absolute right-14 hidden rounded-full bg-[#1e3a6e] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 sm:block">
            Chat on WhatsApp ({whatsappNumber})
          </span>
        </a>

        {/* Direct Call */}
        <a
          href={telHref}
          aria-label={`Call Serial (${serialNumber})`}
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#1e3a6e] text-white shadow-[0_12px_26px_-8px_rgba(30,58,110,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#0e2a6e] active:scale-95"
        >
          <Phone className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
          <span className="pointer-events-none absolute right-14 hidden rounded-full bg-[#0e2a6e] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 sm:block">
            Call Serial ({serialNumber})
          </span>
        </a>
      </div>
    </>
  )
}
