import styles from './Reviews.module.css'
import DashboardCard from '../../components/dashboard-card/DashboardCard'
import { useEffect, useState } from 'react'
import { EMPTY_STATE_ICON, STAR_ICON } from '../../assets/icons/DashboardIcons.jsx'
import { ELLIPSIS_ICON, DELETE_ICON, EDIT_ICON, EDITUSER_ICON } from '../../assets/icons/genral/GeneralIcons.jsx'
import { actionRequired as actionRequiredAsync } from '../../hooks/actionRequired'
import { CopyButton, HoverCard, Menu } from '@mantine/core'
import Table from '../../components/table/Table'
import TableSkeleton from '../../components/table-skeleton/TableSkeleton'
import TableMobileVersion from './components/TableMobileVersion/TableMobileVersion.jsx'
import MobileKpis from '../../components/mobileKpis/MobileKpis.jsx'
import { Carousel } from '@mantine/carousel'

function Reviews() {
  const [reviews, setReviews] = useState([])
  const [reviewsLoading, setReviewsLoading] = useState(true)

  const COPY_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M20 2H10c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2m0 12H10V4h10z" /><path fill="currentColor" d="M14 20H4V10h2V8H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-2h-2z" /></svg>
  const COPY_CHECK_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M8.5 18A2.5 2.5 0 0 1 6 15.5V8H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-2z" /><path fill="currentColor" d="M20 2H10c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2m-1.29 5.71L14 12.42l-2.71-2.71l-1-1L11.7 7.3l1 1l1.29 1.29l3.29-3.29l1-1l1.41 1.41l-1 1Z" /></svg>
  const EMAIL_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32"><path d="M0 0h32v32H0z" fill="none" /><path fill="currentColor" d="M28 6H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2m-2.2 2L16 14.78L6.2 8ZM4 24V8.91l11.43 7.91a1 1 0 0 0 1.14 0L28 8.91V24Z" /></svg>
  const PHONE_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.554 6.24L7.171 2.335c-.39-.45-1.105-.448-1.558.006L2.831 5.128c-.828.829-1.065 2.06-.586 3.047a29.2 29.2 0 0 0 13.561 13.58c.986.479 2.216.242 3.044-.587l2.808-2.813c.455-.455.456-1.174.002-1.564l-3.92-3.365c-.41-.352-1.047-.306-1.458.106l-1.364 1.366a.46.46 0 0 1-.553.088a14.56 14.56 0 0 1-5.36-5.367a.46.46 0 0 1 .088-.554l1.36-1.361c.412-.414.457-1.054.101-1.465" /></svg>

  useEffect(() => {
    let active = true

    async function loadReviews() {
      const results = await actionRequiredAsync()
      if (active) {
        setReviews(results.items.filter((action) => action.type === 'review'))
        setReviewsLoading(false)
      }
    }

    loadReviews()
    return () => { active = false }
  }, [])


  return <main className={styles.reviews}>
    <section className={styles.dashboardCardContainer}>
      <div className={styles.mobileKpis}>
        <MobileKpis>
          <Carousel.Slide>
            <DashboardCard title={<p className={styles.reviewCardTitle}>Active subscriptions</p>} timeRange="this month" value={1280} previous={1140} />
          </Carousel.Slide>
          <Carousel.Slide>
            <DashboardCard title={<p className={styles.reviewCardTitle}>Monthly revenue</p>} timeRange="this month" value={84500} previous={76200} />
          </Carousel.Slide>
          <Carousel.Slide>
            <DashboardCard title={<p className={styles.reviewCardTitle}>Active users</p>} timeRange="this month" value={8640} previous={9920} />
          </Carousel.Slide>
          <Carousel.Slide>
            <DashboardCard title={<p className={styles.reviewCardTitle}>Conversion rate</p>} timeRange="this month" value={4.82} previous={4.35} />
          </Carousel.Slide>
        </MobileKpis>
      </div>
      <div className={styles.reviewKpis}>
        <DashboardCard title={<p className={styles.reviewCardTitle}>Active subscriptions</p>} timeRange="this month" value={1280} previous={1140} />
        <DashboardCard title={<p className={styles.reviewCardTitle}>Monthly revenue</p>} timeRange="this month" value={84500} previous={76200} />
        <DashboardCard title={<p className={styles.reviewCardTitle}>Active users</p>} timeRange="this month" value={8640} previous={9920} />
        <DashboardCard title={<p className={styles.reviewCardTitle}>Conversion rate</p>} timeRange="this month" value={4.82} previous={4.35} />
      </div>
    </section>
    <section>
      <div className={styles.quickActionSectionBoadyContent}>
        <div className={styles.desktopTable}>
          <Table tableLabels={['Name', 'Status', 'Details', 'Date', 'Actions']} columnTemplate="2fr 1fr 2fr 0.7fr 1fr">
          {reviewsLoading ? Array.from({ length: 9 }, (_, index) => <TableSkeleton key={index} />) : reviews.length > 0 ? reviews.map((action, index) => (
            <ul key={action.user.hash_id} className={`${styles.tableitem} ${styles.enter} ${action.review.is_published ? '' : styles.notActive}`} style={{ '--i': index }}>
              <HoverCard width={280} shadow="md" openDelay={350} position="left">
                <HoverCard.Target>
                  <li className={styles.userInfoContainer}>
                    <div className={styles.userIcon}>{action.user.avatar_url ? <img src={action.user.avatar_url} alt={action.user.company_name} /> : action.user.company_name.charAt(0)}</div>
                    <div className={styles.userText}>
                      <span className={styles.conmpanyName}>{action.user.company_name}</span>
                      <span className={styles.userEmail}>{action.user.email}</span>
                    </div>
                  </li>
                </HoverCard.Target>
                <HoverCard.Dropdown bg="var(--top-card-background)" style={{ border: '1px solid var(--border-color)' }}>
                  <div className={styles.dropdownContainer}>
                    <div className={styles.dropdwonUserInfoContainer}>
                      <div className={styles.dropdwonUserInfoItem}>
                        <p className={styles.email}>{EMAIL_ICON}{action.user.email}</p>
                        <CopyButton value={action.user.email}>{({ copied, copy }) => <button type="button" onClick={copy} className={styles.copyBtn} style={{ color: copied ? 'green' : '' }}>{copied ? COPY_CHECK_ICON : COPY_ICON}</button>}</CopyButton>
                      </div>
                      <div className={styles.dropdwonUserInfoItem}>
                        <p className={styles.phone}><span>{PHONE_ICON}</span> +965 5555 0133</p>
                        <CopyButton value="+965 5555 0133">{({ copied, copy }) => <button type="button" onClick={copy} className={styles.copyBtn} style={{ color: copied ? 'green' : '' }}>{copied ? COPY_CHECK_ICON : COPY_ICON}</button>}</CopyButton>
                      </div>
                    </div>
                    <div className={styles.divider} />
                    <div className={styles.userItemontainer}><p>Plan</p><p>pro</p></div>
                    <div className={styles.userItemontainer}><p>Member since</p><p>Apr 2026</p></div>
                  </div>
                </HoverCard.Dropdown>
              </HoverCard>

              <li>
                <div className={`${styles.actionType} ${styles.review}`}>
                   {action.review.is_published ? "Published":"Hidden"}
                </div>
              </li>


              <li className={styles.tableDetails}><div className={styles.reviewDetails}><div className={styles.starts}>{STAR_ICON} {action.review.stars}/5</div><p className={styles.reviewSnappit}>{action.review.review_text}</p></div></li>


              <li className={styles.createdAt}>{new Date(action.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/(\w{3}) /, '$1, ')}</li>
              <li className={styles.tableActions}>
                <Menu shadow="md" width={200} position="bottom-end" classNames={{ dropdown: styles.dropdown, item: styles.menuItem }}>
                  <Menu.Target><button className={styles.moreBtn} onClick={() => { }}>{ELLIPSIS_ICON}</button></Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item leftSection={EDITUSER_ICON}>Edit user</Menu.Item>
                    <Menu.Item leftSection={EDIT_ICON}>Change plan</Menu.Item>
                    <Menu.Item color="red" leftSection={DELETE_ICON}>Delete User</Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </li>
            </ul>
          )) : <div className={styles.tableEmptyStateContainer}>{EMPTY_STATE_ICON}<div className={styles.emptyStateText}><p className={styles.emptyStateMainText}>You're all caught up</p><p className={styles.emptyStateSubText}>No pending reviews</p></div></div>}
          </Table>
        </div>
        <div className={styles.mobileTable}>
          <TableMobileVersion />
        </div>
      </div>
    </section>
  </main>
}

export default Reviews
