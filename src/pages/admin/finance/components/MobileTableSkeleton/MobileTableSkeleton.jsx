import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import styles from './MobileTableSkeleton.module.css'

function MobileTableSkeleton() {
  return (
    <div className={styles.mobileTableSkeleton}>
      <div className={styles.userInfoContainer}>
        <div className={styles.tableUserInfoSkeleton}>
          <Skeleton width={40} height={40} circle baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
          <div className={styles.userInfoTextContainer}>
            <Skeleton width={125} height={16} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
            <Skeleton width={180} height={12} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
          </div>
        </div>
        <div className={styles.amountSkeletonContainer}>
          <Skeleton width={72} height={16} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
        </div>
      </div>
      <div className={styles.detailsSkeleton}>
        <Skeleton width={190} height={14} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
      </div>
      <div className={styles.infoContainer}>
        <div className={styles.typeSkeleton}>
          <Skeleton width={10} height={10} circle baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
          <Skeleton width={54} height={14} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
        </div>
        <Skeleton width={75} height={14} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
      </div>
    </div>
  )
}

export default MobileTableSkeleton
