import { useEffect, useState } from 'react'
import { Menu } from '@mantine/core'
import Table from '../../../../components/table/Table'
import MobileTableSkeleton from '../MobileTableSkeleton/MobileTableSkeleton.jsx'
import PrimaryBtn from '../../../../components/primary-btn/PrimaryBtn.jsx'
import { users as usersAsync } from '../../../../hooks/users.js'
import { PLUS_ICON } from '../../../../assets/icons/UsersIcons.jsx'
import { ELLIPSIS_ICON, DELETE_ICON, PAUSE_ICON, PLAY_ICON, EDIT_ICON, EDITUSER_ICON } from '../../../../assets/icons/genral/GeneralIcons.jsx'
import styles from './TableMobileVersion.module.css'

function TableMobileVersion() {
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState([])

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
    <div className={styles.tableMobileVersion}>
      <Table actions={<PrimaryBtn>{PLUS_ICON} New User</PrimaryBtn>}>
        <div className={styles.usersList}>
          {loading ? (
            <div className={styles.skeletonContainer}>
              {Array.from({ length: 12 }, (_, index) => (
                <MobileTableSkeleton key={index} />
              ))}
            </div>
          ) : (
            users.map((user) => (
              <div
                key={user.id}
                className={`${styles.userItem} ${user.is_active ? '' : styles.notActive}`}
              >
                <div className={styles.userInfoSection}>
                  <div className={styles.avatarSection}>
                    <div className={styles.userIcon}>
                      {user.avatar_url ? (
                        <img src={user.avatar_url} alt={user.company_name} />
                      ) : (
                        user.company_name.charAt(0)
                      )}
                    </div>

                    <div className={styles.userText}>
                      <span className={styles.companyName} title={user.company_name}>
                        {user.company_name}
                      </span>
                      <span className={styles.userEmail} title={user.email}>
                        {user.email}
                      </span>
                    </div>
                  </div>

                  <div>
                    <Menu
                      shadow="md"
                      width={200}
                      position="bottom-end"
                      classNames={{ dropdown: styles.dropdown, item: styles.menuItem }}
                    >
                      <Menu.Target>
                        <button className={styles.moreBtn} onClick={() => {}}>
                          {ELLIPSIS_ICON}
                        </button>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item leftSection={EDITUSER_ICON}>
                          Edit user
                        </Menu.Item>
                        <Menu.Item leftSection={EDIT_ICON}>
                          Change plan
                        </Menu.Item>
                        <Menu.Item leftSection={user.is_active ? PAUSE_ICON : PLAY_ICON}>
                          {user.is_active ? 'Deactivate' : 'Activate'}
                        </Menu.Item>
                        <Menu.Item color="red" leftSection={DELETE_ICON}>
                          Delete User
                        </Menu.Item>
                      </Menu.Dropdown>
                    </Menu>
                  </div>
                </div>

                <div className={styles.infoContainer}>
                  <div className={styles.infoWrapper}>
                    <div className={styles.userStatus}>
                      <div
                        className={styles.circle}
                        style={{
                          backgroundColor: user.is_active ? 'var(--positive-text)' : 'var(--secondary-text)',
                        }}
                      />
                      {user.is_active ? 'Active' : 'Inactive'}
                    </div>
                    <div className={styles.userPlan}>{user.plan ? user.plan : '—'}</div>
                  </div>

                  <div className={styles.createdAt}>
                    {new Date(user.created_at)
                      .toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })
                      .replace(/(\w{3}) /, '$1, ')}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Table>
    </div>
  )
}

export default TableMobileVersion
