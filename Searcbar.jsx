import styles from './SearchBar.module.css'

function SearchBar() {
  return (
    <div className={styles.wrapper}>
      <span className={styles.icon}>🔍</span>
      <input
        type="text"
        placeholder="Search todos..."
        className={styles.input}
      />
    </div>
  )
}

export default SearchBar
