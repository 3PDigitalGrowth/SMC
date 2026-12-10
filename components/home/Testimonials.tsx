import SectionLabel from '@/components/ui/SectionLabel'
import AnimateIn from '@/components/ui/AnimateIn'
import type { ReactNode } from 'react'
import { REVIEW_SETS } from '@/lib/reviews'
import styles from './Testimonials.module.css'

export interface Testimonial {
  quote: string
  author: string
  context?: string
  rating?: number
}

interface TestimonialsProps {
  items?: Testimonial[]
  // Replaces the default heading, e.g. to name the practice area.
  heading?: ReactNode
  // Replaces the default line under the heading.
  intro?: string
}

const GOOGLE_PROFILE_URL = 'https://maps.app.goo.gl/zKVSLimjnENP8s5Z9'

export default function Testimonials({ items = REVIEW_SETS.home, heading, intro }: TestimonialsProps) {
  const hasItems = items.length > 0

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <SectionLabel variant="leaf">What clients say</SectionLabel>
          <h2 className={styles.heading}>
            {heading ?? (hasItems ? (
              <>
                Words from the people we&apos;ve <em>actually helped</em>.
              </>
            ) : (
              <>
                Reviews from people we&apos;ve <em>actually helped</em>.
              </>
            ))}
          </h2>
          <p className={styles.intro}>
            {intro ??
              "Reproduced from our public Google profile. If we've helped you before, a Google review means a lot to a small firm."}
          </p>
        </div>

        {hasItems ? (
          <ul className={styles.list}>
            {items.map((t, i) => (
              <AnimateIn key={`${t.author}-${i}`} delay={i * 80}>
                <li className={styles.item}>
                  {t.rating !== undefined && (
                    <span className={styles.stars} aria-label={`${t.rating} out of 5 stars`}>
                      {'★'.repeat(Math.round(t.rating))}
                      <span className={styles.starsDim}>{'★'.repeat(5 - Math.round(t.rating))}</span>
                    </span>
                  )}
                  <p className={styles.quote}>
                    <span aria-hidden className={styles.quoteMark}>&ldquo;</span>
                    {t.quote}
                  </p>
                  <p className={styles.author}>
                    {t.author}
                    {t.context && <span className={styles.context}> · {t.context}</span>}
                  </p>
                </li>
              </AnimateIn>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <p className={styles.emptyHeading}>
              We&apos;re reproducing reviews from our Google profile here shortly.
            </p>
            <p className={styles.emptyBody}>
              In the meantime, you can read them directly, or add your own.
            </p>
          </div>
        )}

        <div className={styles.cta}>
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaLink}
          >
            Read all reviews on Google
            <span aria-hidden>→</span>
          </a>
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaSecondary}
          >
            Leave a review →
          </a>
        </div>
      </div>
    </section>
  )
}
