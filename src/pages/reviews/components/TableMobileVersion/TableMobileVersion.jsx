import { useEffect, useState } from 'react'
import { Menu } from '@mantine/core'
import Table from '../../../../components/table/Table'
import MobileTableSkeleton from '../MobileTableSkeleton/MobileTableSkeleton'
import { actionRequired as actionRequiredAsync } from '../../../../hooks/actionRequired.js'
import { EMPTY_STATE_ICON, STAR_ICON } from '../../../../assets/icons/DashboardIcons.jsx'
import { ELLIPSIS_ICON, DELETE_ICON, EDIT_ICON, EDITUSER_ICON } from '../../../../assets/icons/genral/GeneralIcons.jsx'
import styles from './TableMobileVersion.module.css'

function TableMobileVersion() {
  const [reviewsLoading, setReviewsLoading] = useState(true)
  const [reviews, setReviews] = useState([])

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

  return (
    <div className={styles.tableMobileVersion}>
      <Table>
        <div className={styles.reviewsList}>
          {reviewsLoading ? (
            <div className={styles.skeletonContainer}>
              {Array.from({ length: 9 }, (_, index) => (
                <MobileTableSkeleton key={index} />
              ))}
            </div>
          ) : reviews.length > 0 ? (
            reviews.map((action) => (
              <div
                key={action.id}
                className={`${styles.reviewItem} ${action.review.is_published ? '' : styles.notActive}`}
              >
                <div className={styles.userInfoSection}>
                  <div className={styles.avatarSection}>
                    <div className={styles.userIcon}>
                      {action.user.avatar_url ? (
                        <img src={action.user.avatar_url} alt={action.user.company_name} />
                      ) : (
                        action.user.company_name.charAt(0)
                      )}
                    </div>

                    <div className={styles.userText}>
                      <span className={styles.companyName} title={action.user.company_name}>
                        {action.user.company_name}
                      </span>
                      <span className={styles.userEmail} title={action.user.email}>
                        {action.user.email}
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
                        <Menu.Item color="red" leftSection={DELETE_ICON}>
                          Delete User
                        </Menu.Item>
                      </Menu.Dropdown>
                    </Menu>
                  </div>
                </div>

                {action.review.review_text && (
                  <p className={styles.reviewSnippet}>{action.review.review_text}</p>
                )}

                <div className={styles.infoContainer}>
                  <div className={styles.infoWrapper}>
                    <div className={styles.reviewStatus}>
                      <div
                        className={styles.circle}
                        style={{
                          backgroundColor: action.review.is_published ? 'var(--positive-text)' : 'var(--secondary-text)',
                        }}
                      />
                      {action.review.is_published ? 'Published' : 'Hidden'}
                    </div>
                    <div className={styles.stars}>
                      {STAR_ICON} {action.review.stars}/5
                    </div>
                  </div>

                  <div className={styles.createdAt}>
                    {new Date(action.created_at)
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
          ) : (
            <div className={styles.tableEmptyStateContainer}>
              {EMPTY_STATE_ICON}
              <div className={styles.emptyStateText}>
                <p className={styles.emptyStateMainText}>You&apos;re all caught up</p>
                <p className={styles.emptyStateSubText}>No pending reviews</p>
              </div>
            </div>
          )}
        </div>
      </Table>
    </div>
  )
}

export default TableMobileVersion
