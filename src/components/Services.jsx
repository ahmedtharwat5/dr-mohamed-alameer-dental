import React from 'react'
import { Activity, Baby, Droplets, HeartPulse, Layers, Smile, Sparkles, Sun } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { Reveal, SectionHeading, Value } from './ui.jsx'

const icons = [Sparkles, HeartPulse, Droplets, Sun, Smile, Activity, Layers, Baby]

export default function Services({ onSelectService }) {
  const { services, texts } = clinicData

  return (
    <section id="services" className="bg-ice/60 py-16 dark:bg-[#102238] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={texts.services.eyebrow}
            title={texts.services.title}
            subtitle={texts.services.subtitle}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={i} delay={Math.min(i * 50, 250)}>
                <div className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#142941] transition duration-300 hover:-translate-y-1 hover:border-teal-brand/30 hover:shadow-lg">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ice text-blue-brand transition dark:bg-white/10 dark:text-[#7ef0e6] group-hover:bg-gradient-to-br group-hover:from-blue-brand group-hover:to-teal-brand group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-base font-extrabold leading-7 text-navy dark:text-[#e0e9fa]">
                    <Value>{service}</Value>
                  </h3>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="mt-auto pt-5 text-right text-xs font-bold text-teal-brand transition hover:text-blue-brand"
                  >
                    {texts.services.choose} ←
                  </button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
