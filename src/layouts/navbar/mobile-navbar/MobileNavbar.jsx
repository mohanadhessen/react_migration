import styles from './MobileNavbar.module.css'
import * as NavbarIcons from '../../../assets/icons/NavbarIcons.jsx'
import { NavLink } from 'react-router'
import { Drawer } from 'vaul'
import { useState } from 'react'


const MORE_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 16 16">
    <path d="M0 0h16v16H0z" fill="none" />
    <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m2.75 12.25h10.5m-10.5-4h10.5m-10.5-4h10.5" />
</svg>




function MobileNavbar() {
    const [opened, setOpened] = useState(false)

    return (
        <Drawer.Root open={opened} onOpenChange={setOpened}>
            <div className={styles.mobileNav}>
                <NavLink to="/admin" end className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_HOME_ICON : NavbarIcons.HOME_ICON}</>}</NavLink>
                <NavLink to="/admin/users" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_USERS_ICON : NavbarIcons.USERS_ICON}</>}</NavLink>
                <NavLink to="/admin/requests" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_REQUESTS_ICON : NavbarIcons.REQUESTS_ICON}</>}</NavLink>
                <NavLink to="/admin/reviews" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_REVIEWS_ICON : NavbarIcons.REVIEW_ICON}</>}</NavLink>

                <Drawer.Trigger asChild>
                    <button type="button" className={styles.mobileNavMoreBtn} aria-label="More navigation links">{MORE_ICON}</button>
                </Drawer.Trigger>
            </div>
            <Drawer.Portal>
                <Drawer.Overlay className={styles.drawerOverlay} />
                <Drawer.Content className={styles.drawerContent}>
                    <Drawer.Title className={styles.drawerTitle}>More navigation</Drawer.Title>
                    <Drawer.Handle className={styles.drawerHandle} />
                    <div className={styles.moreNavLinks}>
                        <NavLink onClick={() => setOpened(false)} to="/admin/plans" className={({ isActive }) => isActive ? `${styles.moreNavLink} ${styles.active}` : styles.moreNavLink}>{({ isActive }) => <>{isActive ? NavbarIcons.CLIPBOARD_ICON_FILLED : NavbarIcons.PLANS_ICON}<span>Plans</span></>}</NavLink>
                        <NavLink onClick={() => setOpened(false)} to="/admin/finance" className={({ isActive }) => isActive ? `${styles.moreNavLink} ${styles.active}` : styles.moreNavLink}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_FINANCE_ICON : NavbarIcons.FINANCE_ICON}<span>Finance</span></>}</NavLink>
                        <NavLink onClick={() => setOpened(false)} to="/admin/settings" end className={({ isActive }) => isActive ? `${styles.moreNavLink} ${styles.active}` : styles.moreNavLink}>{({ isActive }) => <>{isActive ? NavbarIcons.SOLID_SETTINGS_ICON : NavbarIcons.SETTING_ICON}<span>Settings</span></>}</NavLink>
                    </div>
                </Drawer.Content>
            </Drawer.Portal>
        </Drawer.Root>
    )
}

export default MobileNavbar
