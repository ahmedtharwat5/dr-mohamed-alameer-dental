// دوال صغيرة بتساعد الموقع يتعامل مع الأرقام واللينكات والمكان الناقص

export const isPlaceholder = (value) =>
  typeof value === 'string' && /^\[.*\]$/.test(value.trim())

export const hasRealValue = (value) =>
  typeof value === 'string' && value.trim() !== '' && !isPlaceholder(value)

// بيحوّل أي صيغة رقم لمجرّد أرقام مع كود الدولة
export function normalizePhone(value) {
  if (!hasRealValue(value)) return ''
  let digits = value.replace(/\D/g, '')
  if (digits.startsWith('00')) digits = digits.slice(2)
  else if (digits.startsWith('0') && digits.length === 11) digits = '20' + digits.slice(1)
  return digits.length >= 8 && digits.length <= 15 ? digits : ''
}

export function getWhatsAppUrl(phone, message = '') {
  const digits = normalizePhone(phone)
  if (!digits) return ''
  const base = `https://wa.me/${digits}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function getTelUrl(phone) {
  const digits = normalizePhone(phone)
  return digits ? `tel:+${digits}` : ''
}

export function isRealUrl(value) {
  return hasRealValue(value) && /^https?:\/\//i.test(value.trim())
}

export function buildBookingMessage({ doctorName, name, mobile, service, day }) {
  return [
    `مرحباً ${doctorName}،`,
    'أرغب في حجز ميعاد:',
    `الاسم: ${name}`,
    `رقم الموبايل: ${mobile}`,
    `الخدمة: ${service}`,
    `اليوم المناسب: ${day}`,
  ].join('\n')
}
