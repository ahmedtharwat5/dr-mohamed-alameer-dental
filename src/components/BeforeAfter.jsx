import React from 'react'
import { ImageIcon } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { hasRealValue } from '../utils/helpers.js'
import { Reveal, SectionHeading, Value } from './ui.jsx'

function PhotoBox({ src, label, emptyHint }) {
  return (
    <div className="flex-1">
      <p className="mb-2 text-center text-xs font-bold text-slate-500 dark:text-slate-300">{label}</p>
      {hasRealValue(src) ? (
        <img
          src={src}
          alt={label}
          loading="lazy"
          className="aspect-[4/3] w-full rounded-xl border border-slate-100 object-cover dark:border-white/10"
        />
      ) : (
        <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/60 px-3 text-center dark:border-amber-400/50 dark:bg-amber-400/10">
          <ImageIcon className="h-6 w-6 text-amber-500" />
          <span className="mt-2 text-xs font-bold text-amber-800 dark:text-amber-200">{emptyHint}</span>
        </div>
      )}
    </div>
  )
}

export default function BeforeAfter() {
  const { beforeAfter, texts } = clinicData

  return (
    <section id="before-after" className="bg-ice/60 py-16 dark:bg-[#102238] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={texts.beforeAfter.eyebrow}
            title={texts.beforeAfter.title}
            subtitle={`${texts.beforeAfter.note} — ${texts.beforeAfter.imageHint}`}
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {beforeAfter.map((item, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#142941] sm:p-5">
                <h3 className="mb-4 text-sm font-extrabold text-navy dark:text-[#e0e9fa] sm:text-base">
                  <Value>{item.title}</Value>
                </h3>
                <div className="flex gap-3">
                  <PhotoBox src={item.before} label={texts.beforeAfter.before} emptyHint={texts.beforeAfter.addImage} />
                  <PhotoBox src={item.after} label={texts.beforeAfter.after} emptyHint={texts.beforeAfter.addImage} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
