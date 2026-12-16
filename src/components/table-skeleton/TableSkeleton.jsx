import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import styles from './TableSkeleton.module.css'




function TableSkeleton({ columnTemplate }) {
  return (
    <ul className={styles.tableSkeleton} style={columnTemplate ? { gridTemplateColumns: columnTemplate } : undefined}>
      <li className={styles.userSkeleton}>
        <Skeleton width={40} height={40} circle baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
        <div className={styles.userSkeletonText}>
          <Skeleton height={16} width="60%" borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
          <Skeleton height={14} width="80%" borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
        </div>
      </li>
      <li><Skeleton height={18} width={90} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" /></li>
      <li><Skeleton height={18} width={90} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" /></li>
      <li><Skeleton height={18} width={90} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" /></li>
      <li>
        <div className={styles.actionsSkeleton}>
          <Skeleton height={6} width={24} borderRadius={9999} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
        </div>
      </li>
    </ul>
  )
}

export default TableSkeleton
