import React from 'react'
import { Quote, UserRound } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { Reveal, SectionHeading, Value } from './ui.jsx'

export default function Testimonials() {
  const { testimonials, texts } = clinicData

  return (
    <section id="testimonials" className="bg-white py-16 dark:bg-[#0e1d31] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={texts.testimonials.eyebrow}
            title={texts.testimonials.title}
            subtitle={texts.testimonials.note}
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="flex h-full flex-col rounded-2xl border border-slate-100 bg-gradient-to-b from-ice/50 to-white p-6 shadow-sm dark:border-white/10 dark:from-[#142941] dark:to-[#102238]">
                <Quote className="h-8 w-8 text-teal-brand/40" />
                <p className="mt-4 flex-1 text-sm leading-8 text-slate-700 dark:text-slate-200">
                  «<Value>{item.text}</Value>»
                </p>
                <div className="mt-6 flex items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-white/10">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-brand/10 text-blue-brand">
                    <UserRound className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-navy dark:text-[#e0e9fa]">
                    <Value>{item.name}</Value>
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
