import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react'

const pick = (val, lang) => (typeof val === 'object' && val !== null ? val[lang] || val.en : val)

const cardCopy = {
  en: {
    openMaps: 'Open in maps',
    visitingHours: 'Visiting hours',
    callChamber: 'Call chamber',
    directions: 'Directions open in Google Maps',
  },
  bn: {
    openMaps: 'ম্যাপে দেখুন',
    visitingHours: 'রোগী দেখার সময়',
    callChamber: 'চেম্বারে কল করুন',
    directions: 'গুগল ম্যাপে দিকনির্দেশনা',
  },
}

export default function ChamberCard({ chamber, lang = 'en' }) {
  const activeLang = lang === 'bn' ? 'bn' : 'en'
  const c = cardCopy[activeLang]

  const addressText = pick(chamber.address, activeLang)
  const mapsUrl =
    chamber.mapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`
  const telHref = `tel:${(chamber.phone || '01926576245').replace(/[^0-9+]/g, '')}`

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_22px_45px_-14px_rgba(14,42,110,0.24)]">
      <div>
        <div className="relative h-40 overflow-hidden border-b border-slate-200 bg-[#e9effa]">
          <div
            className="absolute inset-0 opacity-70 transition-transform duration-500 group-hover:scale-105"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px), radial-gradient(circle at 75% 30%, rgba(27,67,155,0.16), transparent 55%)',
              backgroundSize: '26px 26px, 26px 26px, 100% 100%',
            }}
          />

          <div className="relative z-10 flex items-center justify-between gap-2 p-3.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0e2a6e] px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-sm">
              <MapPin className="h-3 w-3" />
              {pick(chamber.label, activeLang)}
            </span>
            <span className="rounded-full border border-slate-200 bg-white/95 px-3 py-1 text-[10px] font-bold tracking-wider text-[#0e2a6e] uppercase shadow-sm backdrop-blur-sm">
              {pick(chamber.shiftBadge, activeLang)}
            </span>
          </div>

          <div className="relative z-10 mt-1 flex flex-col items-center justify-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-[#1b439b] text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
              <MapPin className="h-5 w-5" />
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-2 bg-gradient-to-t from-white/95 via-white/85 to-transparent px-3.5 py-2.5 text-xs">
            <span className="truncate font-medium text-slate-700">
              {pick(chamber.area, activeLang)}
            </span>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#0e2a6e] px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1b439b]"
            >
              <span>{c.openMaps}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="space-y-4 p-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-[#0e2a6e]">
              {pick(chamber.hospital, activeLang)}
            </h3>
            <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-600 sm:text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1b439b]" />
              <span>{addressText}</span>
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-[#f8faff] p-4">
            <div className="flex items-center justify-between gap-2 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#1b439b]" />
                {c.visitingHours}
              </span>
              <span className="text-[#1b439b]">{pick(chamber.shiftName, activeLang)}</span>
            </div>

            <div className="mt-2.5 flex items-start justify-between gap-3">
              <div>
                <div className="text-base font-extrabold text-[#0e2a6e] sm:text-lg">
                  {pick(chamber.hours, activeLang)}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-600">
                  {pick(chamber.days, activeLang) || 'Saturday – Thursday'}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-bold tracking-wider text-rose-600 uppercase">
                  {pick(chamber.closedLabel, activeLang) || 'Closed'}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-500">
                  {pick(chamber.fridayNote, activeLang) || 'Friday closed'}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{pick(chamber.note, activeLang)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="group/btn relative inline-flex items-center gap-1.5 overflow-hidden rounded-lg bg-[#0e2a6e] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b439b] hover:shadow-md"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full" />
            <ExternalLink className="relative h-3.5 w-3.5" />
            <span className="relative">{c.openMaps}</span>
          </a>

          <a
            href={telHref}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0e2a6e] hover:bg-blue-50/60 hover:text-[#0e2a6e]"
          >
            <Phone className="h-3.5 w-3.5 text-[#1b439b]" />
            <span>{c.callChamber}</span>
          </a>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 transition-colors hover:text-[#0e2a6e]"
        >
          <span>{c.directions}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </article>
  )
}
