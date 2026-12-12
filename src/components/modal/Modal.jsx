import styles from './Modal.module.css';

export function Modal({ title, description, children }) {
  return <aside id="examples" className={styles.example} aria-labelledby="component-example-title"><div className={styles.exampleIcon} aria-hidden="true">◇</div><div className={styles.exampleCopy}><h2 id="component-example-title">{title}</h2><p>{description}</p>{children}</div></aside>;
}
