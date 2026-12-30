import styles from './Requests.module.css'
import dashboardStyles from '../Dashboard/Dashboard.module.css'
import tableStyles from '../Dashboard/components/DesktopTable/DesktopTable.module.css'
import DashboardCard from '../../../components/dashboard-card/DashboardCard'
import { useRequests } from '../../../hooks/useRequests'
import { EMPTY_STATE_ICON } from '../../../assets/icons/DashboardIcons.jsx'
import { ELLIPSIS_ICON, DELETE_ICON, EDIT_ICON, EDIT_USER_ICON } from '../../../assets/icons/general/GeneralIcons.jsx'
import { CopyButton, HoverCard, Menu, Text, Tooltip } from '@mantine/core'
import Table from '../../../components/table/Table'
import TableSkeleton from '../../../components/table-skeleton/TableSkeleton'
import MobileKpis from '../../../components/mobileKpis/MobileKpis.jsx'
import MobileTable from './components/MobileTable/MobileTable.jsx'
import { Carousel } from '@mantine/carousel'
import ActionDetailsModal from '../../../components/modal/ActionDetailsModal'


const EMAIL_ICON = <svg xmlns="http://www.w3.org/2000/svg" height="1.2em" viewBox="0 0 24 24">
  <path d="M0 0h24v24H0z" fill="none" />
  <g fill="none">
    <path fill="currentColor" d="M2.09 8.78c0-1.96 0-2.94.6-3.2s1.32.4 2.76 1.74l5.2 4.8c.64.6.96.9 1.35.9s.71-.3 1.36-.9l5.2-4.8c1.43-1.34 2.15-2 2.75-1.74s.6 1.24.6 3.2V12c0 3.77 0 5.66-1.17 6.83S17.68 20 13.91 20H10.1c-3.77 0-5.66 0-6.83-1.17S2.09 15.77 2.09 12z" opacity=".2" />
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 20h4.5c3.77 0 5.65 0 6.83-1.17s1.17-3.06 1.17-6.83s0-5.66-1.17-6.83C19.9 4 18.02 4 14.25 4h-4.5C5.98 4 4.1 4 2.92 5.17S1.75 8.23 1.75 12s0 5.66 1.17 6.83C4.1 20 5.98 20 9.75 20" />
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m3.27 5.12l4.47 4.5c2 2.01 3 3.02 4.25 3.02s2.25-1 4.26-3.02l4.48-4.5" />
  </g>
</svg>

const PHONE_ICON = <svg xmlns="http://www.w3.org/2000/svg" height="1.2em" viewBox="0 0 24 24">
  <path d="M0 0h24v24H0z" fill="none" />
  <g fill="none">
    <path fill="currentColor" d="M10.77 14.3L9.7 13.21c-.78-.78-1.17-1.16-1.32-1.64a2 2 0 0 1-.08-.67c.02-.5.3-.98.86-1.92c.43-.73.65-1.1.7-1.5a2 2 0 0 0 0-.54a4 4 0 0 0-.69-1.49L7.8 3.08c-.47-.8-.7-1.2-1.1-1.31s-.8.12-1.61.58l-1.14.64c-.46.26-.69.4-.93.68c-.24.3-.3.48-.4.83c-.63 1.97-1.22 6.7 4.47 12.4c5.69 5.68 10.42 5.11 12.4 4.49c.36-.12.54-.17.83-.41c.3-.24.43-.48.7-.94l.63-1.14c.46-.8.69-1.21.58-1.61s-.51-.63-1.32-1.1l-2.4-1.4c-.72-.41-1.08-.62-1.47-.68a2 2 0 0 0-.57 0c-.4.06-.75.28-1.47.7c-.93.57-1.4.85-1.9.87a2 2 0 0 1-.7-.08c-.47-.15-.85-.54-1.62-1.3" opacity=".2" />
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m10.02 13.46l.43.43c.54.54.8.8 1.1.99a3 3 0 0 0 2.5.3c.33-.1.66-.3 1.32-.68c.33-.2.5-.3.67-.37a2 2 0 0 1 1.37 0c.18.05.35.15.69.35l1.53.9c1.16.67 1.75 1 2.01 1.53a2 2 0 0 1 .22.8c.04.59-.3 1.17-.95 2.35c-.18.31-.27.47-.46.66a2 2 0 0 1-.86.51c-1.88.64-6.7 1.38-12.5-4.43S2.03 6.18 2.67 4.3c.08-.22.11-.32.26-.54c.05-.08.19-.24.25-.31c.2-.19.35-.27.66-.45C5 2.34 5.6 2 6.18 2.04a2 2 0 0 1 .81.22c.52.27.86.85 1.53 2.01L9.4 5.8c.2.34.3.52.37.7a2 2 0 0 1 0 1.34c-.07.17-.17.35-.38.7c-.4.66-.6 1-.7 1.33a3 3 0 0 0 .32 2.47c.18.3.46.57 1 1.13" />
  </g>
</svg>

const CHECK_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 16 16">
  <path d="M0 0h16v16H0z" fill="none" />
  <path fill="currentColor" d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093l3.473-4.425z" />
</svg>

function Requests() {
  const { actions, actionsLoading } = useRequests()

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
      <div className={dashboardStyles.quickActionSectionBodyContent}>
        <div className={styles.desktopTable}>
          <Table tableLabels={['Name', 'Status', 'Details', 'Date', 'Actions']} >
          {actionsLoading ? (
            <>
              {Array.from({ length: 9 }, (_, index) => <TableSkeleton key={index} />)}
            </>
          ) : actions.length > 0 ? (
            actions.map((action, index) => (
              <ActionDetailsModal key={action.user.hash_id} action={action}>
              <ul
                className={`${tableStyles.tableitem} ${tableStyles.enter}`}
                style={{ '--i': index }}
              >
                <HoverCard width={350} shadow="md" openDelay={250} position="top" offset={35} radius={999}>
                  <li className={tableStyles.userInfoContainer}>
                    <HoverCard.Target>
                      <div className={tableStyles.userIcon}>
                        {action.user.avatar_url ? <img src={action.user.avatar_url} alt={action.user.company_name} /> : action.user.company_name.charAt(0)}
                      </div>
                    </HoverCard.Target>
                    <div className={tableStyles.userText}>
                      <Text fw={700} component="span" truncate="end" className={tableStyles.companyName}>{action.user.company_name}</Text>
                      <Text component="span" truncate="end" className={tableStyles.userEmail}>{action.user.email}</Text>
                    </div>
                  </li>
                  <HoverCard.Dropdown bg="var(--top-card-background)" style={{ border: '1px solid var(--border-color)' }} onClick={(event) => event.stopPropagation()}>
                    <div className={tableStyles.dropdownContainer}>
                      <div className={tableStyles.hoverCardUserInfo}>
                        <div className={tableStyles.hoverCardUserIcon}>
                          {action.user.avatar_url ? <img src={action.user.avatar_url} alt={action.user.company_name} /> : action.user.company_name.charAt(0)}
                        </div>
                        <Text fw={700} component="span" truncate="end" className={tableStyles.hoverCardCompanyName}>{action.user.company_name}</Text>
                      </div>
                      <div className={tableStyles.hoverCardBtnsContainer}>
                        <CopyButton value={action.user.email}>
                          {({ copied, copy }) => (
                            <Tooltip
                              position="bottom"
                              label={copied ? 'Copied' : action.user.email}
                              styles={{
                                tooltip: {
                                  backgroundColor: 'var(--background-color)',
                                  border: '1px solid var(--border-color)',
                                  color: 'var(--primary-text)',
                                },
                              }}
                            >
                              <button type="button" onClick={copy} style={copied ? { color: 'var(--primary-text)' } : undefined}>{copied ? CHECK_ICON : EMAIL_ICON}</button>
                            </Tooltip>
                          )}
                        </CopyButton>
                        <CopyButton value={action.user.phone}>
                          {({ copied, copy }) => (
                            <Tooltip
                              position="bottom"
                              label={copied ? 'Copied' : (action.user.phone || 'No phone')}
                              styles={{
                                tooltip: {
                                  backgroundColor: 'var(--background-color)',
                                  border: '1px solid var(--border-color)',
                                  color: 'var(--primary-text)',
                                },
                              }}
                            >
                              <button type="button" onClick={copy} style={copied ? { color: 'var(--primary-text)' } : undefined}>{copied ? CHECK_ICON : PHONE_ICON}</button>
                            </Tooltip>
                          )}
                        </CopyButton>
                      </div>
                    </div>
                  </HoverCard.Dropdown>
                </HoverCard>

                <li>
                  <div className={`${tableStyles.actionType} ${tableStyles.request}`}>
                    <div className={tableStyles.circle} style={{ backgroundColor: '#3F72AF' }} /> Request
                  </div>
                </li>
                <li className={tableStyles.tableDetails}>
                  {action.type == "request" ? <div className={tableStyles.requestDetails}>
                    <div>
                      {action.request.service_type}
                    </div>
                  </div> : null}
                </li>
                <li className={tableStyles.createdAt}>{new Date(action.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", }).replace(/(\w{3}) /, "$1, ")}
                </li>
                <li className={tableStyles.tableActions} onClick={(event) => event.stopPropagation()}>
                  <Menu shadow="md" width={200} position="bottom-end" classNames={{ dropdown: tableStyles.dropdown, item: tableStyles.menuItem }}>
                    <Menu.Target>
                      <button className={tableStyles.moreBtn} onClick={() => { }}>{ELLIPSIS_ICON}</button>
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item leftSection={EDIT_USER_ICON}>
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
              </ActionDetailsModal>
            ))
          ) :
            <div className={tableStyles.tableEmptyStateContainer}>
              {EMPTY_STATE_ICON}
              <div className={tableStyles.emptyStateText}>
                <p className={tableStyles.emptyStateMainText}>You're all caught up</p>
                <p className={tableStyles.emptyStateSubText}>No pending requests</p>
              </div>
            </div>
          }
          </Table>
        </div>
        <div className={styles.mobileTable}>
          <MobileTable actions={actions} actionsLoading={actionsLoading} />
        </div>
      </div>
    </section>
  </main>
}

export default Requests
