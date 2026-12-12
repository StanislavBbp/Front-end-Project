import { useId } from 'react';
import styles from './SearchBar.module.css';

export function SearchBar({ label = 'Поле поиска (пример)', placeholder = 'Введите название товара' }) {
  const inputId = useId();
  return <div className={styles.searchBox}><label className={styles.label} htmlFor={inputId}>{label}</label><div className={styles.inputWrap}><input id={inputId} className={styles.input} type="search" placeholder={placeholder} disabled /></div></div>;
}
