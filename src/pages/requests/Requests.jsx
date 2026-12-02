import styles from './Requests.module.css'
import dashboardStyles from '../Dashboard/Dashboard.module.css'
import DashboardCard from '../../components/dashboard-card/DashboardCard'
import { useEffect, useState } from 'react'
import { EMPTY_STATE_ICON } from '../../assets/icons/DashboardIcons.jsx'
import { ELLIPSIS_ICON, DELETE_ICON, EDIT_ICON, EDITUSER_ICON } from '../../assets/icons/genral/GeneralIcons.jsx'
import { actionRequired as actionRequiredAsync } from '../../hooks/actionRequired'
import { CopyButton, HoverCard, Menu } from '@mantine/core'
import Table from '../../components/table/Table'
import TableSkeleton from '../../components/table-skeleton/TableSkeleton'
import MobileKpis from '../../components/mobileKpis/MobileKpis.jsx'
import TableMobileVersion from './components/TableMobileVersion/TableMobileVersion.jsx'
import { Carousel } from '@mantine/carousel'


function Requests() {
  const [actions, setActions] = useState([])
  const [actionsLoading, setActionsLoading] = useState(true)

  const COPY_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M20 2H10c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2m0 12H10V4h10z" /><path fill="currentColor" d="M14 20H4V10h2V8H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-2h-2z" /></svg>
  const COPY_CHECK_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M8.5 18A2.5 2.5 0 0 1 6 15.5V8H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-2z" /><path fill="currentColor" d="M20 2H10c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2m-1.29 5.71L14 12.42l-2.71-2.71l-1-1L11.7 7.3l1 1l1.29 1.29l3.29-3.29l1-1l1.41 1.41l-1 1Z" /></svg>
  const EMAIL_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32"><path d="M0 0h32v32H0z" fill="none" /><path fill="currentColor" d="M28 6H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2m-2.2 2L16 14.78L6.2 8ZM4 24V8.91l11.43 7.91a1 1 0 0 0 1.14 0L28 8.91V24Z" /></svg>
  const PHONE_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.554 6.24L7.171 2.335c-.39-.45-1.105-.448-1.558.006L2.831 5.128c-.828.829-1.065 2.06-.586 3.047a29.2 29.2 0 0 0 13.561 13.58c.986.479 2.216.242 3.044-.587l2.808-2.813c.455-.455.456-1.174.002-1.564l-3.92-3.365c-.41-.352-1.047-.306-1.458.106l-1.364 1.366a.46.46 0 0 1-.553.088a14.56 14.56 0 0 1-5.36-5.367a.46.46 0 0 1 .088-.554l1.36-1.361c.412-.414.457-1.054.101-1.465" /></svg>

  useEffect(() => {
    let active = true

    async function loadRequests() {
      const results = await actionRequiredAsync()
      if (active) {
        setActions(results.items.filter((action) => action.type === 'request'))
        setActionsLoading(false)
      }
    }

    loadRequests()
    return () => { active = false }
  }, [])



  return <main className={styles.requests}>
    <section className={dashboardStyles.dashboardCardContainer}>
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

    </section>
    <section>
      <div className={dashboardStyles.quickActionSectionBoadyContent}>
        <div className={styles.desktopTable}>
          <Table tableLabels={['Name', 'Status', 'Details', 'Date', 'Actions']} >
          {actionsLoading ? (
            <>
              {Array.from({ length: 9 }, (_, index) => <TableSkeleton key={index} />)}
            </>
          ) : actions.length > 0 ? (
            actions.map((action, index) => (
              <ul
                key={action.user.hash_id}
                className={`${dashboardStyles.tableitem} ${dashboardStyles.enter}`}
                style={{ '--i': index }}
              >
                <HoverCard width={280} shadow="md" openDelay={350} position="left">
                  <HoverCard.Target>
                    <li className={dashboardStyles.userInfoContainer}>

                      <div className={dashboardStyles.userIcon}>
                        {action.user.avatar_url ? <img src={action.user.avatar_url} alt={action.user.company_name} /> : action.user.company_name.charAt(0)}
                      </div>

                      <div className={dashboardStyles.userText}>

                        <span className={dashboardStyles.conmpanyName}>{action.user.company_name}</span>

                        <span className={dashboardStyles.userEmail}>{action.user.email}</span>

                      </div>
                    </li>
                  </HoverCard.Target>
                  <HoverCard.Dropdown bg="var(--top-card-background)" style={{ border: '1px solid var(--border-color)' }}>
                    <div className={dashboardStyles.dropdownContainer}>
                      <div className={dashboardStyles.dropdwonUserInfoContainer}>
                        <div className={dashboardStyles.dropdwonUserInfoItem}>
                          <p className={dashboardStyles.email}>{EMAIL_ICON}{action.user.email}</p>
                          <CopyButton value={action.user.email}>{({ copied, copy }) => <button type="button" onClick={copy} className={dashboardStyles.copyBtn} style={{ color: copied ? 'green' : '' }}>{copied ? COPY_CHECK_ICON : COPY_ICON}</button>}</CopyButton>
                        </div>
                        <div className={dashboardStyles.dropdwonUserInfoItem}>
                          <p className={dashboardStyles.phone}><span>{PHONE_ICON}</span> +965 5555 0133</p>
                          <CopyButton value="+965 5555 0133">{({ copied, copy }) => <button type="button" onClick={copy} className={dashboardStyles.copyBtn} style={{ color: copied ? 'green' : '' }}>{copied ? COPY_CHECK_ICON : COPY_ICON}</button>}</CopyButton>
                        </div>
                      </div>
                      <div className={dashboardStyles.divider} />
                      <div className={dashboardStyles.userItemontainer}><p>Plan</p><p>pro</p></div>
                      <div className={dashboardStyles.userItemontainer}><p>Member since</p><p>Apr 2026</p></div>
                    </div>
                  </HoverCard.Dropdown>
                </HoverCard>

                <li>
                  <div className={`${dashboardStyles.actionType} ${dashboardStyles.request}`}>
                    <div className={dashboardStyles.circle} style={{ backgroundColor: '#3F72AF' }} /> Request
                  </div>
                </li>
                <li className={dashboardStyles.tableDetails}>
                  {action.type == "request" ? <div className={dashboardStyles.requestDetails}>
                    <div>
                      {action.request.service_type}
                    </div>
                  </div> : null}
                </li>
                <li className={dashboardStyles.createdAt}>{new Date(action.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", }).replace(/(\w{3}) /, "$1, ")}
                </li>
                <li className={dashboardStyles.tableActions}>
                  <Menu shadow="md" width={200} position="bottom-end" classNames={{ dropdown: dashboardStyles.dropdown, item: dashboardStyles.menuItem }}>
                    <Menu.Target>
                      <button className={dashboardStyles.moreBtn} onClick={() => { }}>{ELLIPSIS_ICON}</button>
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item leftSection={EDITUSER_ICON}>
                        Edit user
                      </Menu.Item>
                      <Menu.Item leftSection={EDIT_ICON}>
                        Change plan
                      </Menu.Item>
                      <Menu.Item color="red" leftSection={DELETE_ICON}>
                        Delete User
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </li>
              </ul>
            ))
          ) :
            <div className={dashboardStyles.tableEmptyStateContainer}>
              {EMPTY_STATE_ICON}
              <div className={dashboardStyles.emptyStateText}>
                <p className={dashboardStyles.emptyStateMainText}>You're all caught up</p>
                <p className={dashboardStyles.emptyStateSubText}>No pending requests</p>
              </div>
            </div>
          }
          </Table>
        </div>
        <div className={styles.mobileTable}>
          <TableMobileVersion />
        </div>
      </div>
    </section>
  </main>
}

export default Requests
