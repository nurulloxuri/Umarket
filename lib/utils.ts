import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(value: number | string | undefined, currency = 'сум') {
  if (value === undefined || value === null) return ''
  const num = typeof value === 'string' ? Number(value) : value
  if (Number.isNaN(num)) return ''
  // If the stored price looks like a small unit (e.g. 45), treat it as thousands (45 -> 45,000)
  const normalized = Math.abs(num) < 1000 ? num * 1000 : num
  const sign = normalized < 0 ? '-' : ''
  const abs = Math.abs(normalized)
  return sign + abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (currency ? ` ${currency}` : '')
}
