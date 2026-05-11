import { toZonedTime, format } from 'date-fns-tz'

const TZ = 'Asia/Karachi'

export function getPKTDateString(): string {
  return format(toZonedTime(new Date(), TZ), 'yyyy-MM-dd')
}

export function getPKTToday(): Date {
  const str = getPKTDateString()
  return new Date(str + 'T00:00:00')
}

export function daysSince(startDateStr: string): number {
  const start = new Date(startDateStr + 'T00:00:00')
  const today = getPKTToday()
  return Math.floor((today.getTime() - start.getTime()) / 86400000)
}

export function formatPKT(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  })
}

export function getPKTDateStringWithOffset(offset: number): string {
  const today = getPKTToday()
  const d = new Date(today.getTime() + offset * 86400000)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}
