import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { getWhatsAppUrl } from '../utils/helpers.js'
import { SmartLink, ToothLogo, Value } from './ui.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const sections = ['#about', '#services', '#why-us', '#before-after', '#testimonials', '#faq', '#booking', '#contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { clinic, texts } = clinicData
  const whatsappUrl = getWhatsAppUrl(clinic.whatsapp)
  const navItems = texts.nav.map((label, i) => ({ label, href: sections[i] || '#' }))

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-[#0b1728]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-brand to-teal-brand text-white shadow-sm">
            <ToothLogo className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-extrabold text-navy dark:text-[#e0e9fa] sm:text-lg">
              {clinic.doctorName}
            </span>
            <span className="block max-w-[210px] truncate text-[11px] text-slate-500 dark:text-slate-400">
              <Value>{clinic.specialty}</Value>
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-4 lg:flex" aria-label="القائمة الرئيسية">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-blue-brand dark:text-slate-300 dark:hover:text-[#7ef0e6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle />
          <SmartLink
            href={whatsappUrl}
            fallbackMessage={texts.floating.missingWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-xl bg-blue-brand px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-navy lg:inline-block"
          >
            {texts.hero.bookButton}
          </SmartLink>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy dark:border-white/15 dark:text-[#e0e9fa] lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 shadow-lg dark:border-white/10 dark:bg-[#0b1728] lg:hidden" aria-label="قائمة الموبايل">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-ice hover:text-blue-brand dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-[#7ef0e6]"
              >
                {item.label}
              </a>
            ))}
            <SmartLink
              href={whatsappUrl}
              fallbackMessage={texts.floating.missingWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-xl bg-blue-brand px-4 py-3 text-center text-sm font-bold text-white"
              onClick={() => setOpen(false)}
            >
              {texts.hero.bookButton}
            </SmartLink>
          </div>
        </nav>
      )}
    </header>
  )
}
