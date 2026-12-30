import styles from './Logo.module.css'

function Logo() {
  return (
    <div className={styles.logoContainer}>
      <img src='/badia_logo.svg' alt='Badia Logo' className={styles.logo} />
    </div>
  )
}

export default Logo
