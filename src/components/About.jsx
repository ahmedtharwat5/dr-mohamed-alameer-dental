import React from 'react'
import { Award, BadgeCheck, UserRound } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { hasRealValue } from '../utils/helpers.js'
import { Reveal, SectionHeading, ToothLogo, Value } from './ui.jsx'

export default function About() {
  const { clinic, about, texts } = clinicData

  return (
    <section id="about" className="bg-white py-16 dark:bg-[#0e1d31] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={texts.about.eyebrow} title={texts.about.title} />
        </Reveal>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-bl from-ice to-white p-8 shadow-sm dark:border-white/10 dark:from-[#142941] dark:to-[#102238]">
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-teal-brand/10" />
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-brand/10" />
              {hasRealValue(about.photo) ? (
                <img
                  src={about.photo}
                  alt={clinic.doctorName}
                  loading="lazy"
                  className="relative mx-auto aspect-square w-full max-w-sm rounded-2xl object-cover"
                />
              ) : (
                <div className="relative flex aspect-square w-full max-w-sm flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-brand/20 bg-white/70 text-center dark:border-teal-brand/30 dark:bg-white/5">
                  <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-brand to-teal-brand text-white shadow-md">
                    <ToothLogo className="h-11 w-11" />
                  </span>
                  <p className="mt-5 text-xl font-extrabold text-navy dark:text-[#e0e9fa]">{clinic.doctorName}</p>
                  <p className="mt-1 text-sm font-semibold text-blue-brand">
                    <Value>{clinic.specialty}</Value>
                  </p>
                  <p className="mt-5 max-w-[230px] rounded-lg border border-dashed border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 dark:border-amber-400/50 dark:bg-amber-400/10 dark:text-amber-200">
                    مكان اختياري لصورة الدكتور: أضف مسار الصورة في ملف البيانات
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex items-center gap-2 text-sm font-bold text-teal-brand">
              <UserRound className="h-5 w-5" />
              <span>{clinic.doctorName}</span>
            </div>
            <p className="mt-4 text-base leading-9 text-slate-600 dark:text-slate-300">
              <Value>{about.bio}</Value>
            </p>

            <div className="mt-8 rounded-2xl border border-slate-100 bg-ice/70 p-5 dark:border-white/10 dark:bg-[#142941]/70 sm:p-6">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-navy dark:text-[#e0e9fa]">
                <Award className="h-5 w-5 text-blue-brand" />
                {texts.about.certificatesTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {about.certificates.map((cert, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-7 text-slate-700 dark:text-slate-200">
                    <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-teal-brand" />
                    <Value>{cert}</Value>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
