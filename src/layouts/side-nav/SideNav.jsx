import * as NavbarIcons from '../../assets/icons/NavbarIcons.jsx'
import styles from './SideNav.module.css'
import { NavLink } from 'react-router'
import MobileNavbar from './mobile-navbar/MobileNavbar.jsx'



function SideNav() {

    return (

        <nav className={styles.navbar}>
            <div className={styles.desktopNavContainer}>
                <div className={styles.logoContainer}>
                    <div className={styles.brand}>
                        <NavLink to="/">
                            <img src="/badia_logo.svg" alt="Badia Logo" className={styles.logo} />
                        </NavLink>
                        <h2><span>Badia</span></h2>
                    </div>
                </div>
                <div className={styles.linksContainer}>
                    <NavLink to="/admin" end className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_HOME_ICON : NavbarIcons.HOME_ICON}<span>Dashboard</span></>}</NavLink>
                    <NavLink to="/admin/users" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_USERS_ICON : NavbarIcons.USERS_ICON}<span>Users</span></>}</NavLink>
                    <NavLink to="/admin/requests" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_REQUESTS_ICON : NavbarIcons.REQUESTS_ICON}<span>Requests</span></>}</NavLink>
                    <NavLink to="/admin/reviews" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_REVIEWS_ICON : NavbarIcons.REVIEW_ICON}<span>Reviews</span></>}</NavLink>
                    <NavLink to="/admin/plans" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.CLIPBOARD_ICON_FILLED : NavbarIcons.PLANS_ICON}<span>Plans</span></>}</NavLink>
                    <NavLink to="/admin/finance" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_FINANCE_ICON : NavbarIcons.FINANCE_ICON}<span>Finance</span></>}</NavLink>
                </div>
                <div className={styles.bottomSection}>
                    <NavLink to="/admin/settings" end className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_SETTINGS_ICON : NavbarIcons.SETTING_ICON}<span>Settings</span></>}</NavLink>
                </div>
            </div>
            <div className={styles.mobileNavContainer}>
                <MobileNavbar />
            </div>
        </nav>
    )
}

export default SideNav


