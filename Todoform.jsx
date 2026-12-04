import styles from './TodoForm.module.css'

function TodoForm() {
  return (
    <form className={styles.form}>
      <h2 className={styles.heading}>Add New Todo</h2>
      <div className={styles.field}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          placeholder="Enter todo title..."
          className={styles.input}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          placeholder="Enter description..."
          className={styles.textarea}
          rows="3"
        ></textarea>
      </div>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="priority">Priority</label>
          <select id="priority" className={styles.select}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        <button type="submit" className={styles.button}>
          + Add Todo
        </button>
      </div>
    </form>
  )
}

export default TodoForm
