import { Link, NavLink } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext';
import { ThemeToggle } from './ThemeToggle';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/catalog', label: 'Catalog' },
  { to: '/favorites', label: 'Favorites', showCount: true },
  { to: '/contacts', label: 'Contacts' },
];

export function Header({ brand = 'TechHome', tagline = 'Home appliances' }) {
  const { count } = useFavorites();
  const navClass = ({ isActive }) => (isActive ? `${styles.navLink} ${styles.active}` : styles.navLink);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.brand} to="/">
          <span className={styles.brandIcon} aria-hidden="true">TH</span>
          <span><strong>{brand}</strong><small>{tagline}</small></span>
        </Link>
        <nav className={styles.nav} aria-label="Main menu">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
              {item.label}
              {item.showCount && <><span className={styles.badge} aria-hidden="true">{count}</span><span className="sr-only">, items: {count}</span></>}
            </NavLink>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
