import styles from './Hero.module.css'
import DesktopHero from './compoents/desktopversion/DesktopHero'
import MobileHero from './compoents/mobileversion/MobileHero'

function Hero() {
  return (
    <>
      <div className={styles.desktopContainer}>
        <DesktopHero />
      </div>
      <div className={styles.mobileContainer}>
        <MobileHero />
      </div>
    </>
  )
}

export default Hero
