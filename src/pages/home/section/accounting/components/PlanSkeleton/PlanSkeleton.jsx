import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import styles from './PlanSkeleton.module.css'

const FEATURE_SKELETON_COUNT = 10
const FEATURE_SKELETON_WIDTHS = Array.from(
  { length: FEATURE_SKELETON_COUNT },
  () => `${Math.floor(Math.random() * 41) + 40}%`
)

function PlanSkeleton({ middle }) {
  return (
    <div className={`${styles.PlanSkeletonContainer} ${middle ? styles.middle : ''}`}>
      <div className={styles.planSkeletonText}>
        <Skeleton height={18} width={60} borderRadius={4} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
        <Skeleton height={32} width={145} borderRadius={8} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
      </div>
      <div className={styles.planSkeletonBtn}>
        <Skeleton height={44} width="100%" borderRadius={999} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
      </div>
      <div className={styles.planSkeletonFeatures}>
        <div className={styles.planSkeletonFeaturesText}>
          <Skeleton height={18} width={200} borderRadius={999} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
        </div>
        {Array.from({ length: FEATURE_SKELETON_COUNT }, (_, index) => (
          <div className={styles.planSkeletonFeature} key={index}>
            <Skeleton inline containerClassName={styles.planSkeletonItem} height={17} width={17} circle baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
            <Skeleton inline containerClassName={styles.planSkeletonFeatureText} height={14} width={FEATURE_SKELETON_WIDTHS[index]} borderRadius={4} baseColor="var(--skeleton-color)" highlightColor="var(--skeleton-highlight-color)" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default PlanSkeleton
