import styles from './DesktopTable.module.css'
import Table from '../../../../../components/table/Table'
import TableSkeleton from '../../../../../components/table-skeleton/TableSkeleton'
import { PLUS_ICON } from '../../../../../assets/icons/UsersIcons.jsx'
import PrimaryBtn from '../../../../../components/primary-btn/PrimaryBtn.jsx'

function DesktopTable({ payments, paymentsLoading }) {
  return (
    <Table tableLabels={['Name', 'Status', 'Details', 'Amount', 'Submitted']} columnTemplate="2fr 1fr 1.5fr 1fr 1fr" actions={<PrimaryBtn>{PLUS_ICON} New Record</PrimaryBtn>}>
      {paymentsLoading ? (
        Array.from({ length: 9 }, (_, index) => <TableSkeleton key={index} columnTemplate="2fr 1fr 1.5fr 1fr 1fr" />)
      ) : payments.length > 0 ? (
        payments.map((payment, index) => (
          <ul key={payment.payment_hash} className={`${styles.tableitem} ${styles.enter} ${payment.status === 'failed' ? styles.failedPayment : ''}`} style={{ '--i': index }}>
            <li className={styles.userInfoContainer}>
              <div className={styles.userIcon}>{payment.user.company_name.charAt(0)}</div>
              <div className={styles.userText}>
                <span className={styles.companyName}>{payment.user.company_name}</span>
                <span className={styles.userEmail}>{payment.user.email}</span>
              </div>
            </li>
            <li>
              <span className={styles.status}>
                <span className={`${styles.statusDot} ${styles[payment.status]}`} />
                {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
              </span>
            </li>
            <li className={styles.paymentDetails}>
              <span>{payment.plan.name}</span>
              <span className={styles.billingCycle}>{payment.billing_cycle} · {payment.source === 'paymentgateway' ? 'Payment gateway' : 'Manual'}</span>
            </li>
            <li className={styles.amount}>KWD {Number(payment.amount).toFixed(2)}</li>
            <li className={styles.createdAt}>
              {new Date(payment.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/(\w{3}) /, '$1, ')}
            </li>
          </ul>
        ))
      ) : (
        <div className={styles.tableEmptyStateContainer}>
          <p className={styles.emptyStateMainText}>No payments yet</p>
          <p className={styles.emptyStateSubText}>Payments will appear here</p>
        </div>
      )}
    </Table>
  )
}

export default DesktopTable
