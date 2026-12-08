// Christmas closure notice.
//
// Shown in the site-wide notice bar (in place of the AML notice) and in the
// "When we're here" column on /contact while `published` is true.
//
// Dates from Mahima's email of 7 December 2026: out of the office on Friday
// 11 December, closed for Christmas from Friday 18 December, reopening Monday
// 4 January 2027 (the firm's email banner says the same: closed from close of
// business Thursday 17 December). The out-of-office day drops out of the notice
// once it has passed. Confirm the urgent-matters line with Mahima. The bar
// switches itself back to the AML notice from `reopenDate`; set `published`
// back to false after the break.

export const HOLIDAY_NOTICE = {
  published: true,
  /** Short label at the start of the notice bar. */
  label: 'Christmas closure',
  /** A single day out of the office before the break, as it reads in a sentence. */
  outDay: 'Friday 11 December',
  /** Compact form for the notice bar on phones (non-breaking spaces). */
  outDayShort: 'Fri\u00a011\u00a0Dec',
  /** The out-of-office day (YYYY-MM-DD, Adelaide). Mentioned until it ends. */
  outDate: '2026-12-11',
  /** When the office closes, as it reads in a sentence. */
  closes: 'Friday 18 December',
  /** Compact form for the notice bar on phones. */
  closesShort: '18\u00a0Dec',
  /** When the office reopens, as it reads in a sentence. */
  reopens: 'Monday 4 January 2027',
  /** Compact form for the notice bar on phones. */
  reopensShort: '4\u00a0Jan',
  /** First day back (YYYY-MM-DD, Adelaide). The notice hides from this date. */
  reopenDate: '2027-01-04',
  /** What happens to urgent matters during the break. */
  urgent: 'A small team will be checking phone messages and email for urgent matters over the break.',
  /** One-line version for the notice bar. */
  urgentShort: 'Urgent messages are still checked.',
}

// Midnight at the start of a day, Adelaide time (ACDT, UTC+10:30).
function adelaideMidnight(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00+10:30`)
}

/** True while the notice should show. Pass `now` to test a date. */
export function holidayNoticeLive(now: Date = new Date()): boolean {
  if (!HOLIDAY_NOTICE.published) return false
  return now < adelaideMidnight(HOLIDAY_NOTICE.reopenDate)
}

/** True while the out-of-office day is still to come (or is today). */
export function outDayLive(now: Date = new Date()): boolean {
  if (!holidayNoticeLive(now)) return false
  const dayAfter = new Date(adelaideMidnight(HOLIDAY_NOTICE.outDate).getTime() + 24 * 60 * 60 * 1000)
  return now < dayAfter
}
