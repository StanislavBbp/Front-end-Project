import styles from './Layout.module.css';

export function Layout({ header, footer, children }) {
  return <div id="top" className={styles.shell}>{header}<main id="main-content" className={`container ${styles.main}`}>{children}</main>{footer}</div>;
}
