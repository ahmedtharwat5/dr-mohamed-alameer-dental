import React from 'react'
import { clinicData } from '../data/clinicData.js'
import { ToothLogo, Value } from './ui.jsx'

export default function Footer() {
  const { clinic, texts } = clinicData
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy pb-28 pt-12 text-white sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-brand to-blue-brand">
              <ToothLogo className="h-6 w-6 text-white" />
            </span>
            <div>
              <p className="text-lg font-extrabold">{clinic.doctorName}</p>
              <p className="text-xs text-white/70"><Value>{clinic.specialty}</Value></p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold text-white/80">
            {texts.nav.slice(0, 5).map((label, i) => (
              <a key={i} href={['#about', '#services', '#why-us', '#before-after', '#testimonials'][i]} className="hover:text-teal-brand">
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-white/60 sm:flex-row sm:text-right">
          <p>© {year} {clinic.doctorName} — {texts.footer.rights}</p>
          <p>{texts.footer.note}</p>
        </div>
      </div>
    </footer>
  )
}
