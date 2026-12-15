import { SearchBar } from './SearchBar';
import styles from './FilterPanel.module.css';

export function FilterPanel({ title = 'Search and filters', categories = [], query = '', onQueryChange, category = 'All categories', onCategoryChange, sortBy = 'popular', onSortChange }) {
  return (
    <section className={styles.panel} aria-label={title}>
      <h2 className={styles.panelTitle}>{title}</h2>
      <div className={styles.categories} role="group" aria-label="Filter by category"><button type="button" className={styles.catBtn} aria-pressed={category === 'All categories'} onClick={() => onCategoryChange?.('All categories')}>All categories</button>{categories.map((item) => <button type="button" className={styles.catBtn} aria-pressed={category === item} key={item} onClick={() => onCategoryChange?.(item)}>{item}</button>)}</div>
      <div className={styles.controlsGrid}><SearchBar value={query} onChange={onQueryChange} /><div className={styles.field}><label className={styles.label} htmlFor="sort-products">Sort by</label><select id="sort-products" className={styles.select} value={sortBy} onChange={(event) => onSortChange?.(event.target.value)}><option value="popular">Most popular</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="rating">Top rated</option><option value="title">Name</option></select></div></div>
      <p className={styles.hint}>Search matches product name and brand. Categories and sorting apply to the catalog.</p>
    </section>
  );
}
