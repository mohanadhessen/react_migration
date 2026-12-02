import { NOTIFICATION_ICON } from '../../assets/icons/TopNavIcons.jsx'
import Badge from '@mui/material/Badge';
import styles from './TopNav.module.css'
import { useLocation, Link } from 'react-router';
import { Breadcrumbs } from '@mantine/core';
import { NavLink } from 'react-router'


function Demo() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  const items = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/')
    const label = segment
      .split(/[-_]+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')

    return index === segments.length - 1
      ? <span key={href} aria-current="page">{label}</span>
      : <Link to={href} key={href}>{label}</Link>
  })

  return (
    <Breadcrumbs className={styles.breadcrumbs}>
      {segments.length ? <Link to="/">Home</Link> : <span aria-current="page">Home</span>}
      {items}
    </Breadcrumbs>
  );
}


function TopNav() {
  return (
    <div className={styles.topNav}>
      <div className={styles.breadcrumbscontainer}><Demo /></div>
        <NavLink to="/">
          <img src="/badia_logo.svg" alt="Badia Logo" className={styles.logo} />
        </NavLink>
      <Badge variant="dot" color="primary" className={styles.notificationBadge}>
        <button className={styles.notificationBtn}>{NOTIFICATION_ICON}</button>
      </Badge>
    </div>
  )
}

export default TopNav
