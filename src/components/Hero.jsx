import React from 'react'
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { getTelUrl, getWhatsAppUrl, hasRealValue } from '../utils/helpers.js'
import { SmartLink, Value } from './ui.jsx'

// رسم سن لطيف ومضيء مكان صورة الدكتور لحد ما تضيف صورة حقيقية
function HeroArtwork() {
  return (
    <svg viewBox="0 0 320 400" className="h-full w-auto" aria-hidden="true">
      <defs>
        <linearGradient id="toothFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="0.55" stopColor="#e0f7fb" stopOpacity="0.9" />
          <stop offset="1" stopColor="#9bd8f4" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="toothRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ef0e6" />
          <stop offset="1" stopColor="#5e8fe8" />
        </linearGradient>
      </defs>
      <path
        d="M90 58C55 58 34 86 34 128c0 48 18 80 28 128 8 38 14 87 32 112 12 16 30 12 38-8 10-26 14-66 28-82 14 16 18 56 28 82 8 20 26 24 38 8 18-25 24-74 32-112 10-48 28-80 28-128 0-42-21-70-56-70-25 0-42 16-70 16S115 58 90 58Z"
        fill="url(#toothFill)"
        stroke="url(#toothRim)"
        strokeWidth="3.5"
      />
      <circle cx="122" cy="132" r="7" fill="#0b3d6b" opacity="0.45" />
      <circle cx="198" cy="132" r="7" fill="#0b3d6b" opacity="0.45" />
      <path d="M114 166q46 40 92 0" fill="none" stroke="#0b3d6b" strokeWidth="7" strokeLinecap="round" opacity="0.45" />
      <path d="m278 86 4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12Z" fill="#7ef0e6" />
      <path d="m44 106 3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill="#b9f7ef" opacity="0.9" />
      <circle cx="256" cy="216" r="4" fill="#7ef0e6" opacity="0.85" />
      <circle cx="68" cy="210" r="3" fill="#b9f7ef" opacity="0.8" />
    </svg>
  )
}

export default function Hero() {
  const { clinic, texts } = clinicData
  const t = texts.hero
  const whatsappUrl = getWhatsAppUrl(clinic.whatsapp)
  const telUrl = getTelUrl(clinic.phone)

  return (
    <section id="top" className="landing-hero relative">
      <div className="hero-stage">
        <div className="hero-glow pointer-events-none absolute inset-x-0 bottom-0 h-3/4 z-0" />

        <h1 className="hero-headline hero-enter relative z-20 px-4 pt-20 text-center lg:absolute lg:inset-x-0 lg:top-[12vh] lg:px-0 lg:pt-0">
          <span className="hero-kicker hero-enter">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7ef0e6]" aria-hidden="true" />
            <Value>{clinic.specialty}</Value>
          </span>
          <span className="hero-line hero-enter block">{clinic.doctorName}</span>
          <span className="hero-line hero-line--split hero-enter">
            <span>{t.lineOne}</span>
            <span className="hero-word-accent">{t.accentWord}</span>
          </span>
        </h1>

        <div className="hero-character" aria-hidden="true">
          <div className="hero-halo">
            <div className="hero-halo-core" />
          </div>
          {hasRealValue(clinic.heroPhoto) ? (
            <img
              src={clinic.heroPhoto}
              alt=""
              className="relative h-full w-auto object-contain object-bottom"
            />
          ) : (
            <HeroArtwork />
          )}
        </div>

        <div className="hero-mobile-scrim pointer-events-none absolute inset-x-0 bottom-0 z-[8] h-[62%] lg:hidden" />

        <div className="relative z-30 mt-auto px-5 pb-10 pt-6 lg:absolute lg:inset-x-0 lg:bottom-8 lg:mt-0 lg:px-10 lg:pb-0 lg:pt-0">
          <div className="mx-auto flex max-w-md flex-col items-center text-center lg:mx-0 lg:items-start lg:text-right">
            <p className="text-sm leading-8 text-[#e0e9fa]/90 lg:text-base">{t.description}</p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <SmartLink
                href={whatsappUrl}
                fallbackMessage={texts.floating.missingWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn-primary inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-bold transition-colors duration-300"
              >
                <MessageCircle className="h-5 w-5" />
                {t.bookButton}
              </SmartLink>

              <SmartLink
                href={telUrl}
                fallbackMessage={texts.floating.missingPhone}
                className="hero-btn-ghost inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-bold transition duration-300"
              >
                <Phone className="h-5 w-5" />
                {t.callButton}
              </SmartLink>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#e0e9fa]/85 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#7ef0e6]" />
                <Value>{clinic.address}</Value>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#e0e9fa]/85 backdrop-blur-sm">
                <Clock className="h-3.5 w-3.5 text-[#7ef0e6]" />
                <Value>{clinic.workingHours}</Value>
              </span>
            </div>

            {!hasRealValue(clinic.heroPhoto) && (
              <p className="mt-3 text-[11px] text-[#e0e9fa]/55">{t.photoHint}</p>
            )}
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-8 end-8 z-30 hidden items-center gap-2 text-xs tracking-wide text-[#e0e9fa]/70 lg:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7ef0e6]" />
          <span>{t.metaLabel}</span>
        </div>
      </div>
    </section>
  )
}
