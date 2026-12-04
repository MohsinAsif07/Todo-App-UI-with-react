import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>✓</div>
      <div>
        <h1 className={styles.title}>My Todo App</h1>
        <p className={styles.subtitle}>Stay organized, stay productive</p>
      </div>
    </header>
  )
}

export default Header
