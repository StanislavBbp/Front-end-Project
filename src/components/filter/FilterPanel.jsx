import { SearchBar } from './SearchBar';
import styles from './FilterPanel.module.css';

export function FilterPanel({ title = 'Фильтры как переиспользуемые блоки', categories = [] }) {
  return (
    <section className={styles.panel} aria-label={title}>
      <h2 className={styles.panelTitle}>{title}</h2>
      <div className={styles.categories} aria-label="Примеры категорий">{categories.map((category) => <span className={styles.catBtn} key={category}>{category}</span>)}</div>
      <div className={styles.controlsGrid}><SearchBar /><div className={styles.field}><span className={styles.label}>Сортировка (пример)</span><span className={styles.select}>По популярности</span></div></div>
      <p className={styles.hint}>Элементы показаны как примеры интерфейса и не выполняют фильтрацию.</p>
    </section>
  );
}
