import styles from './Header.module.css';

export function Header({ brand = 'TechHome', tagline = 'Компонентная витрина' }) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.brand} href="#top" aria-label={`${brand} — на главную`}>
          <span className={styles.brandIcon} aria-hidden="true">TH</span>
          <span><strong>{brand}</strong><small>{tagline}</small></span>
        </a>
        <nav className={styles.nav} aria-label="Разделы страницы">
          <a className={styles.navLink} href="#catalog">Каталог компонентов</a>
          <a className={styles.navLink} href="#examples">Примеры</a>
        </nav>
      </div>
    </header>
  );
}
