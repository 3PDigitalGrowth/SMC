'use client'

import { useEffect, useState } from 'react'
import { HOLIDAY_NOTICE, holidayNoticeLive, outDayLive } from '@/lib/holiday-notice'
import styles from './ContactBlock.module.css'

// The Christmas note in the contact page's opening-hours column. A client
// component so the dates are checked when the page is viewed, not when it was
// built (the out-of-office day and the reopening both retire themselves).
export default function HolidayNote() {
  const [live, setLive] = useState(HOLIDAY_NOTICE.published)
  const [outDay, setOutDay] = useState(HOLIDAY_NOTICE.published)

  useEffect(() => {
    setLive(holidayNoticeLive())
    setOutDay(outDayLive())
  }, [])

  if (!live) return null

  return (
    <div className={styles.holiday}>
      <p className={styles.holidayLabel}>Over Christmas</p>
      <p className={styles.holidayText}>
        {outDay && <>Out of the office {HOLIDAY_NOTICE.outDay}. </>}
        Closed from {HOLIDAY_NOTICE.closes}, back {HOLIDAY_NOTICE.reopens}.{' '}
        {HOLIDAY_NOTICE.urgent}
      </p>
    </div>
  )
}
