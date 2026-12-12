import { SearchBar } from './SearchBar';
import styles from './FilterPanel.module.css';

export function FilterPanel({ title = 'Поиск и фильтры', categories = [], query = '', onQueryChange, category = 'Все категории', onCategoryChange, sortBy = 'popular', onSortChange }) {
  return (
    <section className={styles.panel} aria-label={title}>
      <h2 className={styles.panelTitle}>{title}</h2>
      <div className={styles.categories} role="group" aria-label="Фильтр по категориям"><button type="button" className={styles.catBtn} aria-pressed={category === 'Все категории'} onClick={() => onCategoryChange?.('Все категории')}>Все категории</button>{categories.map((item) => <button type="button" className={styles.catBtn} aria-pressed={category === item} key={item} onClick={() => onCategoryChange?.(item)}>{item}</button>)}</div>
      <div className={styles.controlsGrid}><SearchBar value={query} onChange={onQueryChange} /><div className={styles.field}><label className={styles.label} htmlFor="sort-products">Сортировка</label><select id="sort-products" className={styles.select} value={sortBy} onChange={(event) => onSortChange?.(event.target.value)}><option value="popular">По популярности</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="rating">По рейтингу</option><option value="title">По названию</option></select></div></div>
      <p className={styles.hint}>Поиск работает по названию и бренду. Категории и сортировка применяются к каталогу.</p>
    </section>
  );
}
