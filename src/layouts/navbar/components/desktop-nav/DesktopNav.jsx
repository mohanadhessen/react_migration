import styles from './DesktopNav.module.css'
import Logo from '../../../../components/logo/Logo'
import LoginModal from '../login-modal/LoginModal'


function DesktopNav() {
  return (
    <nav className={styles.desktopNav}>
      <Logo />
      <div className={styles.linkContainers}>
        <a href='#home'>Home</a>
        <a href=''>Services</a>
        <a href=''>Pricing</a>
        <a href=''>Portfolio</a>
        <a href=''>Contact Us</a>
      </div>
      <LoginModal trigger={
        <button type='button' className={styles.loginButton}>
          Login
        </button>
      } />

    </nav>
  )
}

export default DesktopNav

