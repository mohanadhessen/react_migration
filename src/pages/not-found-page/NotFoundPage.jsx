import styles from './NotFoundPage.module.css'
import { NavLink } from "react-router";

function NotFoundPage() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.icon}>
        <img src="/badia_logo.svg" alt="Badia Logo" />
      </div>
      <div className={styles.content}>
        <h1>
          Page not found
        </h1>
        <p className={styles.notFoundPageSubText}>
          We can’t seem to find the page you are looking for.
        </p>
      </div>
      <div className={styles.actionSection} >
        <NavLink to="/" className={styles.homeLink}>
          Home
        </NavLink>
      </div>
    </div>
  )
}

export default NotFoundPage

