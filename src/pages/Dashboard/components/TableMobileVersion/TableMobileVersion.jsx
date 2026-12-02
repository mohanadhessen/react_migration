import { useEffect, useState } from 'react'
import Table from '../../../../components/table/Table'
import styles from './TableMobileVersion.module.css'
import { actionRequired as actionRequiredAsync } from '../../../../hooks/actionRequired.js'
import { Menu } from '@mantine/core';
import { ELLIPSIS_ICON, DELETE_ICON } from '../../../../assets/icons/genral/GeneralIcons.jsx'
import { STAR_ICON } from '../../../../assets/icons/DashboardIcons.jsx';
import MobileTableSekelton from '../MobileTableSekelton/MobileTableSekelton.jsx';


function TableMobileVersion() {
  const [actionsLoading, setActionsLoading] = useState(false);
  const [actions, setACtions] = useState([])

  useEffect(() => {
    async function actionRequired() {
      setActionsLoading(true)
      const results = await actionRequiredAsync();
      setACtions(results.items)
      setActionsLoading(false)
    }

    actionRequired()
  }, [])


  return <div className={styles.tableMobileVersion}>
    <Table>
      <div className={styles.quickActionSectionBoadyContent}>
        {actionsLoading && <div className={styles.skeletonContainer}>
          <MobileTableSekelton />
          <MobileTableSekelton />
        </div>}
        {actions.map((action) =>

          <div key={action.id} className={styles.quickActionSectionItem}>


            <div className={styles.userInfoSection}>
              <div className={styles.avatarSection}>
                <div className={styles.userIcon}>
                  {action.user.avatar_url ? <img src={action.user.avatar_url} alt={action.user.company_name} /> : action.user.company_name.charAt(0)}
                </div>

                <div className={styles.userText}>

                  <span className={styles.conmpanyName}>{action.user.company_name}</span>
                  <span className={styles.userEmail}>{action.user.email}</span>

                </div>
              </div>
              <div>
                <Menu shadow="md" width={200} position="bottom-end" classNames={{ dropdown: styles.dropdown, item: styles.menuItem }}>
                  <Menu.Target>
                    <button className={styles.moreBtn} onClick={() => { }}>{ELLIPSIS_ICON}</button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item color='green' leftSection={<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                      <path d="M0 0h24v24H0z" fill="none" />
                      <path fill="currentColor" d="m9 20.42l-6.21-6.21l2.83-2.83L9 14.77l9.88-9.89l2.83 2.83z" />
                    </svg>
                    }>
                      Approve
                    </Menu.Item>
                    <Menu.Item leftSection={<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                      <path d="M0 0h24v24H0z" fill="none" />
                      <path fill="currentColor" d="M20 6.91L17.09 4L12 9.09L6.91 4L4 6.91L9.09 12L4 17.09L6.91 20L12 14.91L17.09 20L20 17.09L14.91 12z" />
                    </svg>
                    }>
                      Decline
                    </Menu.Item>
                    <Menu.Item color="red" leftSection={DELETE_ICON}>
                      Delete Request
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </div>
            </div>

            <div className={styles.infoContainer}>
              <div className={styles.infoWraper}>

                <div className={`${styles.actionType} ${action.type == "request" ? styles.request : styles.review}`}>
                  <div className={styles.circle} style={action.type == "request" ? { backgroundColor: "#3F72AF" } : { backgroundColor: "#f0a07a" }} /> {action.type.charAt(0).toUpperCase() + action.type.slice(1)}
                </div>
                {action.type == "request" ? <div className={styles.requestDetails}>
                  <div>
                    {action.request.service_type}
                  </div>
                </div> : <div className={styles.reviewDetails}>
                  <div className={styles.starts}>{STAR_ICON} {action.review.stars}/5</div>

                </div>}

              </div>

              <div>
                {new Date(action.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", }).replace(/(\w{3}) /, "$1, ")}
              </div>
            </div>
          </div>
        )}
      </div>
    </Table>
  </div>
}

export default TableMobileVersion
