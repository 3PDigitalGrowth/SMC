import { CALL_TIMES, type CallTime } from '@/lib/enquiry'
import styles from './CallTimeField.module.css'

interface CallTimeFieldProps {
  // Unique per form instance, so each radio's id and the legend stay paired.
  idPrefix: string
  // Controlled use (React state). Leave both out for a plain form read
  // with FormData: the radios then submit as "callTime".
  value?: CallTime
  onChange?: (value: CallTime) => void
}

// Optional "best time to call" choice on the callback forms. "Any time" is
// selected by default and means no preference.
export default function CallTimeField({ idPrefix, value, onChange }: CallTimeFieldProps) {
  const controlled = value !== undefined

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>
        Best time to call <span className={styles.optional}>Optional</span>
      </legend>
      <div className={styles.options}>
        {CALL_TIMES.map((t) => {
          const id = `${idPrefix}-calltime-${t.value}`
          return (
            <div key={t.value} className={styles.option}>
              <input
                id={id}
                type="radio"
                name="callTime"
                value={t.value}
                className={styles.radio}
                {...(controlled
                  ? { checked: value === t.value, onChange: () => onChange?.(t.value) }
                  : { defaultChecked: t.value === 'any' })}
              />
              <label htmlFor={id} className={styles.chip}>
                {t.label}
              </label>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
