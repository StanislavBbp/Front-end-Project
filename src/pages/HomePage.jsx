import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Page.module.css';

export function HomePage() {
  usePageTitle('Home appliances');
  return (
    <>
      <section className={styles.intro} aria-labelledby="page-title">
        <p className={styles.eyebrow}>TechHome</p>
        <h1 id="page-title">Home appliances</h1>
        <p>Find a refrigerator, washing machine or coffee machine: search by name, filter by category and save the models you like to favorites.</p>
        <div className={styles.actions}>
          <Link className={styles.primaryLink} to="/catalog">Go to the catalog</Link>
          <Link className={styles.secondaryLink} to="/contacts">Ask a question</Link>
        </div>
      </section>
      <aside className={styles.note} aria-labelledby="note-title">
        <h2 id="note-title">Favorites are saved</h2>
        <p>Marked products appear on the Favorites page and stay there after a reload. Your color theme is remembered too.</p>
      </aside>
    </>
  );
}
