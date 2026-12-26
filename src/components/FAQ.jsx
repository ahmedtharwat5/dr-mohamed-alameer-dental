import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { Reveal, SectionHeading, Value } from './ui.jsx'

export default function FAQ() {
  const { faq, texts } = clinicData
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-ice/60 py-16 dark:bg-[#102238] sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={texts.faq.eyebrow} title={texts.faq.title} />
        </Reveal>

        <div className="space-y-3">
          {faq.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <Reveal key={i} delay={i * 40}>
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-white/10 dark:bg-[#142941]">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right"
                  >
                    <span className="text-sm font-extrabold text-navy dark:text-[#e0e9fa] sm:text-base">
                      <Value>{item.q}</Value>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-teal-brand transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-8 text-slate-600 dark:border-white/10 dark:text-slate-300">
                      <Value>{item.a}</Value>
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
