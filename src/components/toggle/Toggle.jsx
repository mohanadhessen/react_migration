import { motion } from 'motion/react'
import styles from './Toggle.module.css'

const spring = {
  type: 'spring',
  visualDuration: 0.2,
  bounce: 0.2,
}

function ToggleHelper({ isOn, onChange, label }) {
  return (
    <div className={styles.toggleExample}>
      <button
        type="button"
        className={styles.toggleContainer}
        style={{
          justifyContent: isOn ? 'flex-end' : 'flex-start',
          backgroundColor: isOn
            ? 'var(--brand-color, #4f46e5)'
            : 'var(--border-color, #d4d4d8)',
        }}
        onClick={() => onChange(!isOn)}
        role="switch"
        aria-checked={isOn}
        aria-label={label || 'Setting'}
      >
        <motion.div className={styles.toggleHandle} layout transition={spring} />
      </button>
    </div>
  )
}

function Toggle({ mainText = '', isOn = false, onChange = () => {} }) {
  return (
    <div className={styles.toggle}>
      <div className={styles.notificationContainer}>
        <div className={styles.notificationHeader}>
          {mainText && (
            <div className={styles.notificationHeaderText}>
              <p className={styles.languageTextMain}>{mainText}</p>
            </div>
          )}
          <ToggleHelper isOn={isOn} onChange={onChange} label={mainText} />
        </div>
      </div>
    </div>
  )
}

export default Toggle
