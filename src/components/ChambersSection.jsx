import { PhoneCall } from 'lucide-react'
import ChamberCard from './ChamberCard'
import { contactInfo } from '../data/mockData'

const jashoreChambers = [
  {
    id: 'chamber-1',
    label: { en: 'Jashore Chamber 1', bn: 'যশোর চেম্বার ১' },
    shiftBadge: { en: 'Morning Shift', bn: 'সকালের শিফট' },
    shiftName: { en: 'Morning Shift', bn: 'সকালের শিফট' },
    area: { en: 'Daratana, Jashore', bn: 'দড়াটানা, যশোর' },
    hospital: {
      en: 'Ibn Sina Hospital & Diagnostic Center',
      bn: 'ইবনে সিনা হাসপাতাল ও ডায়াগনস্টিক সেন্টার',
    },
    address: {
      en: 'House-68, Jail Road, Daratana, Ghop, Jashore.',
      bn: 'হাউজ-৬৮, জেল রোড, দড়াটানা, ঘোপ, যশোর।',
    },
    hours: { en: '10:00 AM – 2:00 PM', bn: 'সকাল ১০:০০ – দুপুর ২:০০' },
    days: { en: 'Saturday – Thursday', bn: 'শনিবার – বৃহস্পতিবার' },
    closedLabel: { en: 'Closed', bn: 'বন্ধ' },
    fridayNote: { en: 'Friday closed', bn: 'শুক্রবার বন্ধ' },
    note: { en: 'Regular consultation available', bn: 'নিয়মিত পরামর্শ সেবা চালু' },
    phone: contactInfo.serialPhone || '01926-576245',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=House-68+Jail+Road+Daratana+Ghop+Jashore',
  },
  {
    id: 'chamber-2',
    label: { en: 'Jashore Chamber 2', bn: 'যশোর চেম্বার ২' },
    shiftBadge: { en: 'Evening Shift', bn: 'সন্ধ্যার শিফট' },
    shiftName: { en: 'Evening Shift', bn: 'সন্ধ্যার শিফট' },
    area: { en: 'General Hospital Road, Jashore', bn: 'জেনারেল হাসপাতাল রোড, যশোর' },
    hospital: {
      en: 'Daratana Hospital & Diagnostic Complex',
      bn: 'দড়াটানা হাসপাতাল ও ডায়াগনস্টিক কমপ্লেক্স',
    },
    address: {
      en: '250 Bedded General Hospital Road, Daratana, Jashore.',
      bn: '২৫০ শয্যা জেনারেল হাসপাতাল রোড, দড়াটানা, যশোর।',
    },
    hours: { en: '5:00 PM – 8:00 PM', bn: 'বিকাল ৫:০০ – রাত ৮:০০' },
    days: { en: 'Saturday – Thursday', bn: 'শনিবার – বৃহস্পতিবার' },
    closedLabel: { en: 'Closed', bn: 'বন্ধ' },
    fridayNote: { en: 'Friday closed', bn: 'শুক্রবার বন্ধ' },
    note: { en: 'Care provided by expert surgeon', bn: 'অভিজ্ঞ সার্জনের তত্ত্বাবধানে সেবা' },
    phone: contactInfo.serialPhone || '01926-576245',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=250+Bedded+General+Hospital+Road+Daratana+Jashore',
  },
]

const sectionCopy = {
  en: {
    badge: 'Chambers',
    title: 'Two places to find me',
    subtitle:
      'Consultations available at reputed hospitals in Jashore. Please check the chamber locations and visiting hours below:',
    callSerial: 'Call for serial',
    footerNote:
      'For serials or urgent enquiries, please call the provided contact numbers directly.',
  },
  bn: {
    badge: 'চেম্বারসমূহ',
    title: 'যশোরে আমার দুটি চেম্বার',
    subtitle:
      'যশোরের স্বনামধন্য দুটি হাসপাতালে পরামর্শ সেবা পাওয়া যায়। নিচে ঠিকানা ও সময়সূচি দেখুন:',
    callSerial: 'সিরিয়ালের জন্য কল করুন',
    footerNote:
      'সিরিয়াল বা জরুরি প্রয়োজনে সরাসরি দেওয়া নম্বরে কল করুন।',
  },
}

export default function ChambersSection({ lang = 'en' }) {
  const activeLang = lang === 'bn' ? 'bn' : 'en'
  const s = sectionCopy[activeLang]
  const telHref = `tel:${(contactInfo.serialPhone || '01926576245').replace(/[^0-9+]/g, '')}`

  return (
    <section id="chambers" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold tracking-[0.18em] text-[#1b439b] uppercase">
            {s.badge}
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {s.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">{s.subtitle}</p>
        </div>

        <a
          href={telHref}
          className="group inline-flex items-center gap-2 rounded-full bg-[#0e2a6e] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b439b] hover:shadow-md"
        >
          <PhoneCall className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
          <span>{s.callSerial}</span>
        </a>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {jashoreChambers.map((chamber) => (
          <ChamberCard key={chamber.id} chamber={chamber} lang={activeLang} />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-5 py-3.5 text-xs text-slate-600 shadow-sm sm:text-sm">
        <span>{s.footerNote}</span>
        <a
          href={telHref}
          className="inline-flex items-center gap-1.5 font-semibold text-[#0e2a6e] transition hover:text-[#1b439b] hover:underline"
        >
          <PhoneCall className="h-4 w-4" />
          <span>{s.callSerial}</span>
        </a>
      </div>
    </section>
  )
}
