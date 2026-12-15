import { useTheme } from '../../context/ThemeContext';
import styles from './Header.module.css';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button type="button" className={styles.themeToggle} onClick={toggleTheme}>
      <span aria-hidden="true">{isDark ? '☀' : '☾'}</span><span className={styles.toggleText}>{isDark ? 'Light theme' : 'Dark theme'}</span>
    </button>
  );
}
