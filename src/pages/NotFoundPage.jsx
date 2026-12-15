import { Link, useLocation } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Page.module.css';

export function NotFoundPage() {
  const { pathname } = useLocation();
  usePageTitle('Page not found');
  return (
    <section className={styles.pageHeading} aria-labelledby="not-found-title">
      <p className={styles.notFoundCode} aria-hidden="true">404</p>
      <h1 id="not-found-title">Page not found</h1>
      <p>There is no page at <code>{pathname}</code>. Check the link or go back to the home page.</p>
      <div className={styles.actions}>
        <Link className={styles.primaryLink} to="/">Home page</Link>
        <Link className={styles.secondaryLink} to="/catalog">Catalog</Link>
      </div>
    </section>
  );
}
