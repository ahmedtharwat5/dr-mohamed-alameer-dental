import React from 'react'
import { BadgeCheck, Clock3, HeartHandshake, ShieldCheck } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { Reveal, SectionHeading, Value } from './ui.jsx'

const icons = [BadgeCheck, Clock3, HeartHandshake, ShieldCheck]

export default function WhyUs() {
  const { whyUs, texts } = clinicData

  return (
    <section id="why-us" className="bg-white py-16 dark:bg-[#0e1d31] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={texts.whyUs.eyebrow} title={texts.whyUs.title} />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((reason, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={i} delay={i * 60}>
                <div className="h-full rounded-2xl border border-slate-100 bg-gradient-to-b from-white to-ice/60 p-6 shadow-sm dark:border-white/10 dark:from-[#142941] dark:to-[#102238]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-brand/10 text-teal-brand">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-4 text-sm font-bold leading-8 text-slate-700 dark:text-slate-200">
                    <Value>{reason}</Value>
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
