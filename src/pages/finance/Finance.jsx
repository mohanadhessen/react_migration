import { useEffect, useState } from 'react'
import { Carousel } from '@mantine/carousel'
import DashboardCard from '../../components/dashboard-card/DashboardCard'
import MobileKpis from '../../components/mobileKpis/MobileKpis.jsx'
import { payments as paymentsAsync } from '../../hooks/payments'
import styles from './Finance.module.css'
import DesktopTable from './components/DesktopTable/DesktopTable.jsx'
import TableMobile from './components/TableMobile/TableMobile.jsx'
import { PLUS_ICON } from '../../assets/icons/UsersIcons.jsx'
import PrimaryBtn from '../../components/primary-btn/PrimaryBtn.jsx'

const cards = [
  { title: 'Total payments', value: 248, previous: 226 },
  { title: 'Paid payments', value: 211, previous: 194 },
  { title: 'Revenue this month (KWD)', value: 24750, previous: 22100 },
  { title: 'Payments this month', value: 34, previous: 29 },
]

function Finance() {
  const [payments, setPayments] = useState([])
  const [paymentsLoading, setPaymentsLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function loadPayments() {
      const results = await paymentsAsync()
      if (active) {
        setPayments(results.items)
        setPaymentsLoading(false)
      }
    }

    loadPayments()
    return () => { active = false }
  }, [])

  return (
    <main className={styles.finance}>
      <PrimaryBtn className={styles.newRecordMobileBtn}>New Record</PrimaryBtn>
      <section className={styles.dashboardCardContainer}>
        <div className={styles.mobileKpis}>
          <MobileKpis>
            {cards.map((card) => (
              <Carousel.Slide key={card.title}>
                <DashboardCard title={<p className={styles.cardTitle}>{card.title}</p>} timeRange="this month" value={card.value} previous={card.previous} />
              </Carousel.Slide>
            ))}
          </MobileKpis>
        </div>
        <div className={styles.kpis}>
          {cards.map((card) => (
            <DashboardCard key={card.title} title={<p className={styles.cardTitle}>{card.title}</p>} timeRange="this month" value={card.value} previous={card.previous} />
          ))}
        </div>
      </section>
      <section className={styles.table}>
        <div className={styles.desktopTable}>
          <DesktopTable payments={payments} paymentsLoading={paymentsLoading} />
        </div>
        <div className={styles.mobileTable}>
          <TableMobile payments={payments} paymentsLoading={paymentsLoading} />
        </div>
      </section>
    </main>
  )
}

export default Finance
