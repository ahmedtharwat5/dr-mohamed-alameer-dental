import React, { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'

// سويتش الثيم: نفس فكرة زرار الشمس/القمر الدائري مع حفظ الاختيار
export default function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark'),
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('clinic-theme', dark ? 'dark' : 'light')
    } catch (e) {}
  }, [dark])

  const label = dark ? clinicData.texts.theme.disableDark : clinicData.texts.theme.enableDark

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      title={label}
      onClick={() => setDark((v) => !v)}
      className={`relative inline-flex h-9 w-[78px] shrink-0 items-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-brand dark:focus-visible:ring-offset-navy ${
        dark ? 'bg-navy text-blue-200' : 'bg-yellow-400 text-yellow-100'
      }`}
    >
      {/* أيقونة القمر في المسار (تظهر في الوضع النهاري) */}
      <Moon
        className={`absolute end-2 h-5 w-5 transition-all duration-500 ${dark ? 'scale-0' : 'scale-100'}`}
      />
      {/* أيقونة الشمس في المسار (تظهر في الوضع الليلي) */}
      <Sun
        className={`absolute start-2 h-5 w-5 transition-all duration-500 ${dark ? 'scale-100' : 'scale-0'}`}
      />
      {/* الكرة البيضا المتحرّكة */}
      <span
        className={`absolute top-0.5 start-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-500 ${
          dark ? '-translate-x-[42px]' : 'translate-x-0'
        }`}
      >
        {dark ? (
          <Moon className="h-[18px] w-[18px] text-slate-700 transition-transform duration-500" />
        ) : (
          <Sun className="h-[18px] w-[18px] text-yellow-500 transition-transform duration-500" />
        )}
      </span>
    </button>
  )
}
