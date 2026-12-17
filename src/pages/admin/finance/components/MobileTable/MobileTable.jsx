import Table from '../../../../../components/table/Table'
import MobileTableSkeleton from '../MobileTableSkeleton/MobileTableSkeleton'
import styles from './MobileTable.module.css'

function MobileTable({ payments, paymentsLoading }) {
  return (
    <div className={styles.tableMobileVersion}>
      <Table>
        <div className={styles.paymentsList}>
          {paymentsLoading ? (
            <div className={styles.skeletonContainer}>
              {Array.from({ length: 9 }, (_, index) => (
                <MobileTableSkeleton key={index} />
              ))}
            </div>
          ) : payments.length > 0 ? (
            payments.map((payment, index) => (
              <div
                key={payment.payment_hash}
                className={`${styles.paymentItem} ${styles.enter} ${payment.status === 'failed' ? styles.failedPayment : ''}`}
                style={{ '--i': index }}
              >
                <div className={styles.userInfoSection}>
                  <div className={styles.avatarSection}>
                    <div className={styles.userIcon}>
                      {payment.user.avatar_url ? (
                        <img src={payment.user.avatar_url} alt={payment.user.company_name} />
                      ) : (
                        payment.user.company_name.charAt(0)
                      )}
                    </div>

                    <div className={styles.userText}>
                      <span className={styles.companyName} title={payment.user.company_name}>
                        {payment.user.company_name}
                      </span>
                      <span className={styles.userEmail} title={payment.user.email}>
                        {payment.user.email}
                      </span>
                    </div>
                  </div>

                  <div className={styles.amount}>
                    KWD {Number(payment.amount).toFixed(2)}
                  </div>
                </div>

                <div className={styles.paymentDetails}>
                  <span className={styles.planName}>{payment.plan.name}</span>
                  <span className={styles.billingCycle}>
                    {' '}· {payment.billing_cycle} · {payment.source === 'paymentgateway' ? 'Payment gateway' : 'Manual'}
                  </span>
                </div>

                <div className={styles.infoContainer}>
                  <div className={styles.status}>
                    <span className={`${styles.statusDot} ${styles[payment.status]}`} />
                    {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                  </div>

                  <div className={styles.createdAt}>
                    {new Date(payment.created_at)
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
              <p className={styles.emptyStateMainText}>No payments yet</p>
              <p className={styles.emptyStateSubText}>Payments will appear here</p>
            </div>
          )}
        </div>
      </Table>
    </div>
  )
}

export default MobileTable
