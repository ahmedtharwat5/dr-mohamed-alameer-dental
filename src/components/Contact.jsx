import React from 'react'
import { Clock, ExternalLink, MapPin, Navigation, Share2 } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { hasRealValue, isRealUrl } from '../utils/helpers.js'
import { Reveal, SectionHeading, SmartLink, Value } from './ui.jsx'

export default function Contact() {
  const { clinic, texts } = clinicData
  const t = texts.contact
  const mapReady = isRealUrl(clinic.mapUrl)

  return (
    <section id="contact" className="bg-ice/60 py-16 dark:bg-[#102238] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col gap-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#142941] sm:p-8">
              <div className="flex items-start gap-3 rounded-2xl bg-ice/70 p-4 dark:bg-white/5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-brand shadow-sm dark:bg-[#0c1b2e] dark:text-[#7ef0e6]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-teal-brand">{t.addressLabel}</p>
                  <p className="mt-1 text-sm font-bold leading-7 text-navy dark:text-[#e0e9fa]"><Value>{clinic.address}</Value></p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-ice/70 p-4 dark:bg-white/5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-brand shadow-sm dark:bg-[#0c1b2e] dark:text-[#7ef0e6]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-teal-brand">{t.hoursLabel}</p>
                  <p className="mt-1 text-sm font-bold leading-7 text-navy dark:text-[#e0e9fa]"><Value>{clinic.workingHours}</Value></p>
                </div>
              </div>

              <div className="mt-auto pt-2">
                <p className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <Share2 className="h-4 w-4 text-teal-brand" />
                  {t.socialLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {clinic.social.map((item, i) => (
                    <SmartLink
                      key={i}
                      href={isRealUrl(item.url) ? item.url : ''}
                      fallbackMessage={texts.placeholderTooltip}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-navy transition hover:border-teal-brand/40 hover:bg-ice dark:border-white/15 dark:bg-[#0c1b2e] dark:text-[#e0e9fa] dark:hover:bg-white/10"
                    >
                      <Value>{item.name}</Value>
                    </SmartLink>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm dark:border-white/10 dark:bg-[#142941]">
              {isRealUrl(clinic.mapEmbedUrl) ? (
                <iframe
                  src={clinic.mapEmbedUrl}
                  title={t.mapLabel}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[320px] w-full border-0"
                  allowFullScreen
                />
              ) : (
                <div className="flex min-h-[320px] flex-col items-center justify-center bg-ice/50 p-6 text-center dark:bg-white/5">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-brand shadow-sm">
                    <Navigation className="h-8 w-8" />
                  </span>
                  <p className="mt-4 text-base font-extrabold text-navy dark:text-[#e0e9fa]">{t.mapLabel}</p>
                  <p className="mt-2 text-sm font-semibold leading-7 text-slate-600 dark:text-slate-300">
                    <Value>{clinic.address}</Value>
                  </p>
                  {!mapReady && (
                    <p className="mt-4 rounded-lg border border-dashed border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 dark:border-amber-400/50 dark:bg-amber-400/10 dark:text-amber-200">
                      {t.mapPlaceholder}
                    </p>
                  )}
                  <SmartLink
                    href={mapReady ? clinic.mapUrl : ''}
                    fallbackMessage={t.missingMap}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-navy"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {t.openMap}
                  </SmartLink>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
