import styles from './TodoCard.module.css'

function TodoCard({ todo }) {
  return (
    <div className={`${styles.card} ${todo.completed ? styles.completed : ''}`}>
      <div className={styles.top}>
        <span className={`${styles.priority} ${styles[todo.priority.toLowerCase()]}`}>
          {todo.priority}
        </span>
        <span className={styles.date}>{todo.date}</span>
      </div>
      <h3 className={styles.title}>{todo.title}</h3>
      <p className={styles.description}>{todo.description}</p>
      <div className={styles.actions}>
        <button className={`${styles.btn} ${styles.completeBtn}`}>
          {todo.completed ? '✓ Completed' : '✓ Complete'}
        </button>
        <button className={`${styles.btn} ${styles.editBtn}`}>✎ Edit</button>
        <button className={`${styles.btn} ${styles.deleteBtn}`}>🗑 Delete</button>
      </div>
    </div>
  )
}

export default TodoCard
