import styles from './Footer.module.css';

export function Footer({ note = 'Демонстрация компонентной архитектуры React' }) {
  return <footer className={styles.footer}><div className={`container ${styles.inner}`}><p className={styles.title}>TechHome</p><p className={styles.subtitle}>{note}</p></div></footer>;
}
