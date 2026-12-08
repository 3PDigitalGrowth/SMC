'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { HOLIDAY_NOTICE, holidayNoticeLive, outDayLive } from '@/lib/holiday-notice'
import styles from './AMLBanner.module.css'

const STORAGE_KEY = 'amlBannerDismissed'
const HOLIDAY_STORAGE_KEY = 'holidayBannerDismissed'

export default function AMLBanner() {
  const ref = useRef<HTMLDivElement>(null)
  const [dismissed, setDismissed] = useState(false)
  // Start from the static flag so the server and first client render agree,
  // then check the date once mounted (the notice retires itself on reopening).
  const [holiday, setHoliday] = useState(HOLIDAY_NOTICE.published)
  const [outDay, setOutDay] = useState(HOLIDAY_NOTICE.published)
  const storageKey = holiday ? HOLIDAY_STORAGE_KEY : STORAGE_KEY

  useEffect(() => {
    setHoliday(holidayNoticeLive())
    setOutDay(outDayLive())
  }, [])

  // Read the per-session dismissal for whichever notice is showing.
  useEffect(() => {
    setDismissed(sessionStorage.getItem(storageKey) === '1')
  }, [storageKey])

  // Publish the banner height to a CSS variable so the fixed nav and page
  // content can offset by it. Height varies as the notice wraps on narrow
  // screens, so we track it with a ResizeObserver.
  useEffect(() => {
    const root = document.documentElement
    const el = ref.current
    if (dismissed || !el) {
      root.style.setProperty('--aml-banner-h', '0px')
      return
    }
    const apply = () => root.style.setProperty('--aml-banner-h', `${el.offsetHeight}px`)
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    return () => ro.disconnect()
  }, [dismissed, holiday])

  function dismiss() {
    sessionStorage.setItem(storageKey, '1')
    setDismissed(true)
  }

  if (dismissed) return null

  if (holiday) {
    return (
      <div
        ref={ref}
        className={`${styles.banner} ${styles.holiday}`}
        role="region"
        aria-label="Christmas closure notice"
      >
        <div className={styles.inner}>
          <p className={styles.text}>
            <strong className={styles.lead}>{HOLIDAY_NOTICE.label}:</strong>{' '}
            <span className={styles.long}>
              {outDay && <>Out of the office {HOLIDAY_NOTICE.outDay}. </>}
              Closed from {HOLIDAY_NOTICE.closes}, back {HOLIDAY_NOTICE.reopens}.{' '}
              {HOLIDAY_NOTICE.urgentShort}
            </span>
            <span className={styles.short}>
              {outDay && <>Out {HOLIDAY_NOTICE.outDayShort}. </>}
              Closed {HOLIDAY_NOTICE.closesShort} to {HOLIDAY_NOTICE.reopensShort}.{' '}
              {/* Two lines on a phone: the urgent line waits until the extra day has passed. */}
              {!outDay && HOLIDAY_NOTICE.urgentShort}
            </span>{' '}
            <Link href="/contact" className={styles.link}>How to reach us</Link>
          </p>
          <button type="button" className={styles.close} onClick={dismiss} aria-label="Dismiss notice">
            &times;
          </button>
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} className={styles.banner} role="region" aria-label="Important notice">
      <div className={styles.inner}>
        <p className={styles.text}>
          <strong className={styles.lead}>Important notice:</strong> New Anti-Money Laundering
          (AML) requirements may mean we need to verify your identity and obtain additional
          information before providing some legal services.{' '}
          <Link href="/identity-checks" className={styles.link}>See what identification you may need</Link>
        </p>
        <button type="button" className={styles.close} onClick={dismiss} aria-label="Dismiss notice">
          &times;
        </button>
      </div>
    </div>
  )
}
