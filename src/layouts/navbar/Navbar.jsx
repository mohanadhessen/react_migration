import styles from './Navbar.module.css'
import DesktopNav from './components/desktop-nav/DesktopNav'
import MobileNav from './components/mobile-nav/MobileNav'

function Navbar() {
  return <>
    <div className={styles.desktopNav}>
      <DesktopNav />
    </div>
    <div className={styles.mobileNav}>
      <MobileNav />
    </div>
  </>
}

export default Navbar
