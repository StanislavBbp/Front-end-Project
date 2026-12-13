import { useFavorites } from '../../context/FavoritesContext';
import { ThemeToggle } from './ThemeToggle';
import styles from './Header.module.css';

export function Header({ brand = 'TechHome', tagline = 'Компонентная витрина' }) {
  const { count } = useFavorites();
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
        <div className={styles.tools}>
          <span className={styles.favorites} aria-live="polite">♥ Избранное: {count}</span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
