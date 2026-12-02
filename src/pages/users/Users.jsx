import { PLUS_ICON } from '../../assets/icons/UsersIcons.jsx'
import { ARROW_UP, ARROW_DOWN, ELLIPSIS_ICON, DELETE_ICON, PAUSE_ICON, PLAY_ICON, EDIT_ICON, EDITUSER_ICON } from '../../assets/icons/genral/GeneralIcons.jsx'
import { useEffect, useState } from 'react'
import styles from './Users.module.css'
import Table from '../../components/table/Table'
import { users as usersAsync } from '../../hooks/users'
import { Toaster, toast } from 'sonner'
import { Menu } from '@mantine/core';
import TableSkeleton from '../../components/table-skeleton/TableSkeleton.jsx'
import PrimaryBtn from '../../components/primary-btn/PrimaryBtn.jsx'
import PlanDistribution from './components/PlanDistribution/PlanDistribution.jsx'
import UsersGrowth from './components/UsersGrowth/UsersGrowth.jsx'
import MobilePrimaryKpis from '../../components/mobilePrimaryKpis/MobilePrimaryKpis.jsx'
import { Carousel } from '@mantine/carousel'
import TableMobileVersion from './components/TableMobileVersion/TableMobileVersion.jsx'

const LABELS = ["User", "Plan", "Status", "Joined", "Actions"];

function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadUsers() {
      setLoading(true)
      const results = await usersAsync()
      setUsers(results)
      setLoading(false)
    }

    loadUsers()
  }, [])

  return (
    <main className={styles.users}>

      <PrimaryBtn className={styles.newUserMobilebtn}>
        New User
      </PrimaryBtn>

      <section>
        <div className={styles.primaryKpis}>
          <PlanDistribution />
          <UsersGrowth />
        </div>
        <div className={styles.mobilePrimaryKpis}>
          <MobilePrimaryKpis>
            <Carousel.Slide>
              <PlanDistribution />
            </Carousel.Slide>
            <Carousel.Slide>
              <UsersGrowth />
            </Carousel.Slide>
          </MobilePrimaryKpis>
        </div>
      </section>


      <section className={styles.table}>
        <div className={styles.desktopTable}>
          <Table tableLabels={LABELS} actions={<PrimaryBtn>{PLUS_ICON} New User</PrimaryBtn>}>
            {loading ?
              <div className={styles.skeletonContainer}>
                {Array.from({ length: 24 }, (_, index) => (
                  <TableSkeleton key={index} />
                ))}
              </div>
              : users.map((user, index) => {
                return (

                  <ul
                    className={`${styles.userTableItem} ${styles.enter} ${user.is_active ? '' : styles.notActive}`}
                    key={user.id}
                    style={{ '--i': index }}
                  >
                    <li className={styles.userName}>
                      <div className={styles.userIcon}>
                        {user.avatar_url ? <img src={user.avatar_url} alt={user.company_name} /> : user.company_name.charAt(0)}
                      </div>

                      <div className={styles.userText}>

                        <span className={styles.conmpanyName} title={user.company_name}>{user.company_name}</span>

                        <span className={styles.userEmail} title={user.email}>{user.email}</span>

                      </div>
                    </li>


                    <li className={styles.userPlan}>{user.plan ? user.plan : "—"}</li>
                    <li className={styles.status}>{user.is_active ? "Active" : "Inactive"}</li>
                    <li className={styles.createdAt}>{new Date(user.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", }).replace(/(\w{3}) /, "$1, ")}</li>
                    <li>
                      <Menu shadow="md" width={200} position="bottom-end" classNames={{ dropdown: styles.dropdown, item: styles.menuItem }}>
                        <Menu.Target>
                          <button className={styles.moreBtn} onClick={() => { }}>{ELLIPSIS_ICON}</button>
                        </Menu.Target>
                        <Menu.Dropdown>
                          <Menu.Item leftSection={EDITUSER_ICON}>
                            Edit user
                          </Menu.Item>
                          <Menu.Item leftSection={EDIT_ICON}>
                            Change plan
                          </Menu.Item>
                          <Menu.Item leftSection={user.is_active ? PAUSE_ICON : PLAY_ICON}>
                            {user.is_active ? "Deactivate" : "Activate"}
                          </Menu.Item>
                          <Menu.Item color="red" leftSection={DELETE_ICON}>
                            Delete User
                          </Menu.Item>
                        </Menu.Dropdown>
                      </Menu>
                    </li>
                  </ul>
                )
              })
            }

          </Table>
        </div>
        <div className={styles.mobileTable}>
          <TableMobileVersion/>
        </div>
      </section>
    </main >
  )
}

export default Users



