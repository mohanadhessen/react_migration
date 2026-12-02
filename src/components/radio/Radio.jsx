import styles from './Radio.module.css'

function Radio({ name, value, checked, onChange }) {
  return <input type='radio' name={name} value={value} checked={checked} onChange={onChange} className={styles.radio} />
}

export default Radio
