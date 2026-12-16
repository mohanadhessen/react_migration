import { Carousel } from '@mantine/carousel'
import DashboardCard from '../../components/dashboard-card/DashboardCard'
import MobileKpis from '../../components/mobileKpis/MobileKpis.jsx'
import styles from './Finance.module.css'
import DesktopTable from './components/DesktopTable/DesktopTable.jsx'

const cards = [
  { title: 'Total payments', value: 248, previous: 226 },
  { title: 'Paid payments', value: 211, previous: 194 },
  { title: 'Revenue this month (KWD)', value: 24750, previous: 22100 },
  { title: 'Payments this month', value: 34, previous: 29 },
]

function Finance() {
  return (
    <main className={styles.finance}>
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
        <DesktopTable />
      </section>
    </main>
  )
}

export default Finance
