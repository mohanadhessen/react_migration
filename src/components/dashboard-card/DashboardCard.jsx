import styles from './DashboardCard.module.css'
import { ARROW_UP, ARROW_DOWN } from '../../assets/icons/genral/GeneralIcons.jsx'


function DashboardCard({ title, children, actions, timeRange, value, previous }) {



  return (
    <div className={styles.dashboardCardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.cardTitleContainer}>{title}</div>
        {actions && actions}
      </div>

      <div className={styles.dashboardCardBody}>
        <p className={styles.cardValue}>{value}</p>
        {children}
      </div>
      <div className={styles.footerContainer}>
        <div className={styles.timeRange}>{timeRange}</div>
        {value && previous && (
          <div className={styles.percentage} style={{ color: value > previous ? 'var(--positive-text)' : 'var(--negative-text)', backgroundColor: value > previous ? 'var(--positive-bg)' : 'var(--negative-bg)' }}>
            {`${((value - previous) / previous * 100).toFixed(2)}%`}
            {value > previous ? ARROW_UP : ARROW_DOWN}
          </div>
        )}
      </div>
    </div >
  )
}

export default DashboardCard