import styles from './FilterButtons.module.css'

function FilterButtons() {
  return (
    <div className={styles.wrapper}>
      <button className={`${styles.btn} ${styles.active}`}>All</button>
      <button className={styles.btn}>Active</button>
      <button className={styles.btn}>Completed</button>
    </div>
  )
}

export default FilterButtons
