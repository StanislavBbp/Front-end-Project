import { Link, NavLink } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext';
import { ThemeToggle } from './ThemeToggle';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/favorites', label: 'Избранное', showCount: true },
  { to: '/contacts', label: 'Контакты' },
];

export function Header({ brand = 'TechHome', tagline = 'Бытовая техника для дома' }) {
  const { count } = useFavorites();
  const navClass = ({ isActive }) => (isActive ? `${styles.navLink} ${styles.active}` : styles.navLink);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.brand} to="/">
          <span className={styles.brandIcon} aria-hidden="true">TH</span>
          <span><strong>{brand}</strong><small>{tagline}</small></span>
        </Link>
        <nav className={styles.nav} aria-label="Основное меню">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
              {item.label}
              {item.showCount && <><span className={styles.badge} aria-hidden="true">{count}</span><span className="sr-only">, товаров: {count}</span></>}
            </NavLink>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
