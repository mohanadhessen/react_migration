import { FILTER_IOCN, SEARCH_ICON } from '../../assets/icons/TableIcons.jsx'
import styles from './Table.module.css'






function Table({ tableLabels, children, actions, columnTemplate }) {
  return (
    <div className={styles.table}>
      <div className={styles.TableHeader}>

        <div className={styles.searchContainer}>
          <div className={styles.searchBar}>
            {SEARCH_ICON}
            <input type="text" placeholder="Search" />
          </div>
          <button className={styles.filterBtn}>{FILTER_IOCN}</button>
        </div>
        <div className={styles.actionSection}>
          {actions}
        </div>
      </div>

      <div className={styles.tableContentWrapper}>
        {tableLabels && <div className={styles.tableLabels}>
          <ul className={styles.tableLabe} style={{ display: 'grid', gridTemplateColumns: columnTemplate || `2fr repeat(${tableLabels.length - 1}, minmax(0, 1fr))` }}>
            {tableLabels.map((tableLabel) => (
              <li className={`${styles.tableLabel} ${tableLabel == "Actions" ? styles.actionLabel : ""}`} key={tableLabel} >{tableLabel}</li>
            ))}
          </ul>
        </div>}
        <div className={styles.tableBodyWrapper}>
          {children}
        </div>
      </div>

    </div>
  )
}

export default Table
