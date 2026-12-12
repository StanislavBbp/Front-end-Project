import { useId } from 'react';
import styles from './SearchBar.module.css';

export function SearchBar({ label = 'Поиск товаров', placeholder = 'Введите название или бренд', value = '', onChange }) {
  const inputId = useId();
  return <div className={styles.searchBox}><label className={styles.label} htmlFor={inputId}>{label}</label><div className={styles.inputWrap}><input id={inputId} className={styles.input} type="search" placeholder={placeholder} value={value} onChange={(event) => onChange?.(event.target.value)} /></div></div>;
}
