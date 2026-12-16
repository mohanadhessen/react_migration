

import Skeleton from 'react-loading-skeleton'
import styles from './DesktopMobileSkeleton.module.css'

function DesktopMobileSkeleton() {
  return Array.from({ length: 9 }, (_, index) => (
    <ul className={styles.tableSkeleton} key={index}>
    <li className={styles.userSkeleton}>
      <Skeleton width={40} height={40} circle baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
      <div className={styles.userSkeletonText}>
        <Skeleton height={16} width="60%" borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
        <Skeleton height={14} width="80%" borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
      </div>
    </li>
    <li>
      <Skeleton height={18} width={80} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
    </li>
    <li className={styles.reviewDetailsSkeleton}>
      <div className={styles.reviewDetailsSkeletonstarts}>
        <Skeleton height={14} width={14} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
        <Skeleton height={14} width={22} borderRadius={4} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
      </div>
      <Skeleton height={14} width={250} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
    </li>
    <li><Skeleton height={18} width={110} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" /></li>
    <li>
      <div className={styles.actionsSkeleton}>
        <Skeleton height={6} width={24} borderRadius={9999} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
      </div>
    </li>
    </ul>
  ))
}

export default DesktopMobileSkeleton
