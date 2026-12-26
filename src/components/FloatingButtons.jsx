import React from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { getTelUrl, getWhatsAppUrl } from '../utils/helpers.js'
import { SmartLink } from './ui.jsx'

export default function FloatingButtons() {
  const { clinic, texts } = clinicData
  const whatsappUrl = getWhatsAppUrl(clinic.whatsapp)
  const telUrl = getTelUrl(clinic.phone)

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 flex gap-3 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:flex-col">
      <SmartLink
        href={whatsappUrl}
        fallbackMessage={texts.floating.missingWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-900/20 transition hover:-translate-y-0.5 hover:bg-[#1fbe5c] sm:flex-none sm:rounded-full sm:px-5"
        aria-label={texts.floating.whatsapp}
      >
        <MessageCircle className="h-5 w-5" />
        <span>{texts.floating.whatsapp}</span>
      </SmartLink>

      <SmartLink
        href={telUrl}
        fallbackMessage={texts.floating.missingPhone}
        className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-brand px-4 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-brand/25 transition hover:-translate-y-0.5 hover:bg-navy sm:flex-none sm:rounded-full sm:px-5"
        aria-label={texts.floating.call}
      >
        <Phone className="h-5 w-5" />
        <span>{texts.floating.call}</span>
      </SmartLink>
    </div>
  )
}
