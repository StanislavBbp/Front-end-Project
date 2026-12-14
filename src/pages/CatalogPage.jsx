import { useMemo, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { useProducts } from '../hooks/useProducts';
import { useFavorites } from '../context/FavoritesContext';
import { FilterPanel } from '../components/filter/FilterPanel';
import { ProductList } from '../components/list/ProductList';
import { ProductCard } from '../components/card/ProductCard';
import { filterAndSortProducts } from '../utils/catalog';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Page.module.css';

export function CatalogPage() {
  usePageTitle('Каталог');
  const { products, status, error, retry } = useProducts();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все категории');
  const [sortBy, setSortBy] = useState('popular');
  const debouncedQuery = useDebounce(query);
  const categories = useMemo(() => [...new Set(products.map((product) => product.category))], [products]);
  const visibleProducts = useMemo(
    () => filterAndSortProducts(products, { query: debouncedQuery, category, sortBy }),
    [products, debouncedQuery, category, sortBy],
  );

  return (
    <>
      <div className={styles.pageHeading}>
        <p className={styles.eyebrow}>Каталог</p>
        <h1>Каталог бытовой техники</h1>
      </div>
      <FilterPanel categories={categories} query={query} onQueryChange={setQuery} category={category} onCategoryChange={setCategory} sortBy={sortBy} onSortChange={setSortBy} />
      <section className={styles.catalog} aria-labelledby="catalog-title">
        <div className={styles.sectionHeading}><h2 id="catalog-title">Товары</h2><span className={styles.count} aria-live="polite">{status === 'success' ? `Найдено: ${visibleProducts.length}` : null}</span></div>
        {status === 'loading' && <p className={styles.status} role="status">Загружаем каталог…</p>}
        {status === 'error' && <div className={styles.status} role="alert"><p>{error}</p><button type="button" onClick={retry}>Повторить загрузку</button></div>}
        {status === 'empty' && <p className={styles.status} role="status">Каталог пока пуст.</p>}
        {status === 'success' && (visibleProducts.length
          ? <ProductList products={visibleProducts} renderCard={(product) => <ProductCard product={product} isFavorite={isFavorite(product.id)} onToggleFavorite={toggleFavorite} />} />
          : <p className={styles.status} role="status">По вашему запросу ничего не найдено. Измените поиск или категорию.</p>)}
      </section>
    </>
  );
}
