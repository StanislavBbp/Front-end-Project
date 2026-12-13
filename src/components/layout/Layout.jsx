import styles from './Layout.module.css';

export function Layout({ header, footer, children }) {
  return (
    <div id="top" className={styles.shell}>
      <a className="skip-link" href="#main-content">Перейти к содержимому</a>
      {header}
      <main id="main-content" tabIndex={-1} className={`container ${styles.main}`}>{children}</main>
      {footer}
    </div>
  );
}
