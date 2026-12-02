import styles from './PrimaryBtn.module.css'

function PrimaryBtn({ children, className = "" }) {
  return (
    <button className={`${styles.primaryBtn} ${className}`}>
      {children}
    </button>
  );
}
export default PrimaryBtn
