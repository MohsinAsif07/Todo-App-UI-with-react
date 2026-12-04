import styles from './Stats.module.css'

function Stats() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h3>5</h3>
        <p>Total Todos</p>
      </div>
      <div className={styles.card}>
        <h3>3</h3>
        <p>Active</p>
      </div>
      <div className={styles.card}>
        <h3>2</h3>
        <p>Completed</p>
      </div>
    </div>
  )
}

export default Stats
