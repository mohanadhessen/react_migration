import styles from './Dashboard.module.css'
import DashboardCard from '../../../components/dashboard-card/DashboardCard'
import { Carousel } from '@mantine/carousel'
import RevenueCard from './components/RevenueCard/RevenueCard.jsx'
import SystemUsageCard from './components/SystemUsageCard/SystemUsageCard.jsx'
import DesktopTable from './components/DesktopTable/DesktopTable.jsx'
import MobileTable from './components/MobileTable/MobileTable.jsx'
import MobileKpis from '../../../components/mobileKpis/MobileKpis.jsx'
import MobilePrimaryKpis from '../../../components/mobilePrimaryKpis/MobilePrimaryKpis.jsx'

function Dashboard() {
  return (
    <main className={styles.dashboard}>
      <section className={styles.dashboardCardContainer}>
        <div className={styles.mobileKpis}>
          <MobileKpis>
            <Carousel.Slide>
              <DashboardCard title={<p className={styles.cardTitle}>Active subscriptions</p>} timeRange="this month" value={1280} previous={1140} />
            </Carousel.Slide>
            <Carousel.Slide>
              <DashboardCard title={<p className={styles.cardTitle}>Monthly revenue</p>} timeRange="this month" value={84500} previous={76200} />
            </Carousel.Slide>
            <Carousel.Slide>
              <DashboardCard title={<p className={styles.cardTitle}>Active users</p>} timeRange="this month" value={8640} previous={9920} />
            </Carousel.Slide>
            <Carousel.Slide>
              <DashboardCard title={<p className={styles.cardTitle}>Conversion rate</p>} timeRange="this month" value={4.82} previous={4.35} />
            </Carousel.Slide>
          </MobileKpis>
        </div>
        <div className={styles.kpis}>
          <DashboardCard title={<p className={styles.cardTitle}>Active subscriptions</p>} timeRange="this month" value={1280} previous={1140} />
          <DashboardCard title={<p className={styles.cardTitle}>Monthly revenue</p>} timeRange="this month" value={84500} previous={76200} />
          <DashboardCard title={<p className={styles.cardTitle}>Active users</p>} timeRange="this month" value={8640} previous={9920} />
          <DashboardCard title={<p className={styles.cardTitle}>Conversion rate</p>} timeRange="this month" value={4.82} previous={4.35} />
        </div>

        <div className={styles.mobilePrimaryKpis}>
          <MobilePrimaryKpis>
            <Carousel.Slide>
              <RevenueCard />
            </Carousel.Slide>
            <Carousel.Slide>
              <SystemUsageCard />
            </Carousel.Slide>
          </MobilePrimaryKpis>
        </div>

        <div className={styles.primaryKpis}>
          <RevenueCard />
          <SystemUsageCard />
        </div>
      </section>

      <section className={styles.quickActionSection}>
        <div className={styles.quickActionSectionBody}>
          <div className={styles.quickActionSectionBodyContent}>
            <div className={styles.desktopTable}>
              <DesktopTable />
            </div>
            <div className={styles.mobileTable}>
              <MobileTable />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Dashboard
