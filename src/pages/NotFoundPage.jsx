import { Link, useLocation } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Page.module.css';

export function NotFoundPage() {
  const { pathname } = useLocation();
  usePageTitle('Страница не найдена');
  return (
    <section className={styles.pageHeading} aria-labelledby="not-found-title">
      <p className={styles.notFoundCode} aria-hidden="true">404</p>
      <h1 id="not-found-title">Страница не найдена</h1>
      <p>Адреса <code>{pathname}</code> на сайте нет. Проверьте ссылку или вернитесь на главную.</p>
      <div className={styles.actions}>
        <Link className={styles.primaryLink} to="/">На главную</Link>
        <Link className={styles.secondaryLink} to="/catalog">В каталог</Link>
      </div>
    </section>
  );
}
