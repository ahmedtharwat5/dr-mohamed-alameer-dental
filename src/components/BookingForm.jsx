import React, { useEffect, useState } from 'react'
import { CalendarDays, CheckCircle2, MessageCircle, Phone, Send, User, Stethoscope } from 'lucide-react'
import { clinicData } from '../data/clinicData.js'
import { buildBookingMessage, getTelUrl, getWhatsAppUrl } from '../utils/helpers.js'
import { Reveal, SectionHeading, SmartLink, Value } from './ui.jsx'

function todayISO() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export default function BookingForm({ selectedService }) {
  const { clinic, services, texts } = clinicData
  const t = texts.booking

  const [form, setForm] = useState({ name: '', mobile: '', service: '', day: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }))
      setError('')
    }
  }, [selectedService])

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setError('')
    setSuccess('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    const { name, mobile, service, day } = form
    const cleanMobile = mobile.trim().replace(/[\s-]/g, '').replace(/^00/, '')

    if (!name.trim() || !service || !day || !cleanMobile) {
      setError(t.requiredError)
      return
    }
    if (!/^\+?\d{8,15}$/.test(cleanMobile)) {
      setError(t.mobileError)
      return
    }

    const message = buildBookingMessage({
      doctorName: clinic.doctorName,
      name: name.trim(),
      mobile: mobile.trim(),
      service,
      day,
    })
    const url = getWhatsAppUrl(clinic.whatsapp, message)

    if (!url) {
      setError(t.missingWhatsapp)
      return
    }

    window.open(url, '_blank', 'noopener,noreferrer')
    setSuccess(t.successNote)
  }

  const telUrl = getTelUrl(clinic.phone)

  return (
    <section id="booking" className="bg-white py-16 dark:bg-[#0e1d31] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-7">
          <Reveal className="lg:col-span-4">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-blue-brand/5 dark:border-white/10 dark:bg-[#142941] sm:p-8"
              noValidate
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="booking-name" className="mb-2 flex items-center gap-2 text-sm font-bold text-navy dark:text-[#e0e9fa]">
                    <User className="h-4 w-4 text-teal-brand" />
                    {t.nameLabel}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={update('name')}
                    placeholder={t.namePlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-ice/40 px-4 py-3 text-sm text-navy outline-none transition placeholder:text-slate-400 focus:border-teal-brand focus:bg-white focus:ring-2 focus:ring-teal-brand/20 dark:border-white/15 dark:bg-[#0c1b2e] dark:text-[#e0e9fa] dark:placeholder:text-slate-500 dark:focus:bg-[#0e2036]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-mobile" className="mb-2 flex items-center gap-2 text-sm font-bold text-navy dark:text-[#e0e9fa]">
                    <Phone className="h-4 w-4 text-teal-brand" />
                    {t.mobileLabel}
                  </label>
                  <input
                    id="booking-mobile"
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    dir="ltr"
                    value={form.mobile}
                    onChange={update('mobile')}
                    placeholder={t.mobilePlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-ice/40 px-4 py-3 text-left text-sm text-navy outline-none transition placeholder:text-slate-400 focus:border-teal-brand focus:bg-white focus:ring-2 focus:ring-teal-brand/20 dark:border-white/15 dark:bg-[#0c1b2e] dark:text-[#e0e9fa] dark:placeholder:text-slate-500 dark:focus:bg-[#0e2036]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-service" className="mb-2 flex items-center gap-2 text-sm font-bold text-navy dark:text-[#e0e9fa]">
                    <Stethoscope className="h-4 w-4 text-teal-brand" />
                    {t.serviceLabel}
                  </label>
                  <select
                    id="booking-service"
                    required
                    value={form.service}
                    onChange={update('service')}
                    className="w-full rounded-xl border border-slate-200 bg-ice/40 px-4 py-3 text-sm text-navy outline-none transition focus:border-teal-brand focus:bg-white focus:ring-2 focus:ring-teal-brand/20"
                  >
                    <option value="">{t.servicePlaceholder}</option>
                    {services.map((service, i) => (
                      <option key={i} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-day" className="mb-2 flex items-center gap-2 text-sm font-bold text-navy dark:text-[#e0e9fa]">
                    <CalendarDays className="h-4 w-4 text-teal-brand" />
                    {t.dayLabel}
                  </label>
                  <input
                    id="booking-day"
                    type="date"
                    required
                    min={todayISO()}
                    value={form.day}
                    onChange={update('day')}
                    className="w-full rounded-xl border border-slate-200 bg-ice/40 px-4 py-3 text-sm text-navy outline-none transition focus:border-teal-brand focus:bg-white focus:ring-2 focus:ring-teal-brand/20"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-bold leading-6 text-amber-800 dark:border-amber-400/50 dark:bg-amber-400/10 dark:text-amber-200">
                  {error}
                </p>
              )}
              {success && (
                <p role="status" className="mt-5 flex items-start gap-2 rounded-xl border border-teal-brand/30 bg-teal-brand/10 px-4 py-3 text-xs font-bold leading-6 text-navy dark:text-[#e0e9fa]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" />
                  {success}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-teal-brand to-blue-brand px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-brand/20 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Send className="h-5 w-5" />
                {t.submit}
                <MessageCircle className="h-5 w-5" />
              </button>
            </form>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-3">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-gradient-to-b from-navy to-blue-brand p-6 text-white shadow-lg dark:from-[#12325a] dark:to-[#0e5a8a] sm:p-8">
              <div>
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                  {clinic.doctorName}
                </span>
                <p className="mt-5 text-xl font-extrabold leading-8">
                  تفضّل تتكلم معانا مباشرة؟
                </p>
                <p className="mt-2 text-sm leading-7 text-white/80">
                  تقدر تبعتلنا على الواتساب أو تتصل بالعيادة في أي وقت من مواعيد العمل.
                </p>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="rounded-xl bg-white/10 p-3.5">
                    <p className="text-[11px] font-bold text-teal-brand/90">رقم التليفون</p>
                    <p className="mt-1 font-bold"><Value>{clinic.phone}</Value></p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3.5">
                    <p className="text-[11px] font-bold text-teal-brand/90">مواعيد العمل</p>
                    <p className="mt-1 font-bold"><Value>{clinic.workingHours}</Value></p>
                  </div>
                </div>
              </div>

              <SmartLink
                href={telUrl}
                fallbackMessage={texts.floating.missingPhone}
                className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-extrabold text-navy transition hover:bg-ice"
              >
                <Phone className="h-4 w-4" />
                {texts.hero.callButton}
              </SmartLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
