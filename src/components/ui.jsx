import React, { useEffect, useRef, useState } from 'react'
import { isPlaceholder } from '../utils/helpers.js'
import { clinicData } from '../data/clinicData.js'

// أي نص جوّه [قوسين] بيظهر بلون برتقالي متقطع عشان تعرف إنه لسه ناقص
export function Value({ children, className = '' }) {
  if (typeof children === 'string' && isPlaceholder(children)) {
    return (
      <span
        className={`inline-block rounded-lg border border-dashed border-amber-400 bg-amber-50 px-2 py-0.5 text-amber-800 dark:border-amber-400/60 dark:bg-amber-400/10 dark:text-amber-200 ${className}`}
        title={clinicData.texts.placeholderTooltip}
      >
        {children}
      </span>
    )
  }
  return <span className={className}>{children}</span>
}

// حركة ظهور هادية وبسيطة لما القسم يوصل لشاشة المريض
export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow && (
        <span className="inline-block rounded-full bg-teal-brand/10 px-4 py-1 text-xs font-bold tracking-wide text-teal-brand">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-2xl font-extrabold text-navy dark:text-[#e0e9fa] sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">{subtitle}</p>}
    </div>
  )
}

// لو اللينك لسه مكان ناقص، بدل ما يفتح رابط مكسور بين رسالة واضحة
export function SmartLink({ href, fallbackMessage, className = '', children, ...rest }) {
  if (href) {
    return (
      <a href={href} className={className} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.alert(fallbackMessage)}
      title={fallbackMessage}
      {...rest}
    >
      {children}
    </button>
  )
}

// أيقونة سن بسيطة مرسومة بـ SVG (خفيفة وسريعة)
export function ToothLogo({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.5 3.2C5.4 3.2 4 5 4 7.4c0 2.6.9 4.3 1.5 6.4.5 1.8.6 4.3 1.7 6.1.6 1 1.5 1.1 2.1.3.8-1.1 1-3.7 1.7-5 .5-.9 1.3-1.3 2-1.3s1.5.4 2 1.3c.7 1.3.9 3.9 1.7 5 .6.8 1.5.7 2.1-.3 1.1-1.8 1.2-4.3 1.7-6.1.6-2.1 1.5-3.8 1.5-6.4 0-2.4-1.4-4.2-3.5-4.2-1.6 0-2.7.8-4 .8s-2.4-.8-4-.8Z" />
      <path d="M9.3 6.2c.7.5 1.6.7 2.7.7" opacity="0.7" />
    </svg>
  )
}
