import { useMemo, useState } from 'react';
import { useDebounce } from './hooks/useDebounce';
import { useProducts } from './hooks/useProducts';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Layout } from './components/layout/Layout';
import { FilterPanel } from './components/filter/FilterPanel';
import { ProductList } from './components/list/ProductList';
import { ProductCard } from './components/card/ProductCard';
import { Modal } from './components/modal/Modal';
import styles from './App.module.css';
import { filterAndSortProducts } from './utils/catalog.js';

export function App() {
  const { products, status, error, retry } = useProducts();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все категории');
  const [sortBy, setSortBy] = useState('popular');
  const [favorites, setFavorites] = useState([]);
  const debouncedQuery = useDebounce(query);
  const categories = [...new Set(products.map((product) => product.category))];
  const visibleProducts = useMemo(
    () => filterAndSortProducts(products, { query: debouncedQuery, category, sortBy }),
    [products, debouncedQuery, category, sortBy],
  );

  const toggleFavorite = (productId) => {
    setFavorites((current) => current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId]);
  };

  return (
    <Layout header={<Header />} footer={<Footer />}>
      <section className={styles.intro} aria-labelledby="page-title">
        <p className={styles.eyebrow}>Галерея компонентов</p>
        <h1 id="page-title">Архитектура TechHome</h1>
        <p>Переиспользуемые блоки получают данные через props, а экран собирается из небольших компонентов.</p>
      </section>
      <FilterPanel categories={categories} query={query} onQueryChange={setQuery} category={category} onCategoryChange={setCategory} sortBy={sortBy} onSortChange={setSortBy} />
      <section className={styles.catalog} aria-labelledby="catalog-title">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Композиция компонентов</p><h2 id="catalog-title">Каталог бытовой техники</h2></div><span className={styles.count} aria-live="polite">{status === 'success' ? `Найдено: ${visibleProducts.length}` : null}</span></div>
        {status === 'loading' && <p className={styles.status} role="status">Загружаем каталог…</p>}
        {status === 'error' && <div className={styles.status} role="alert"><p>{error}</p><button type="button" onClick={retry}>Повторить загрузку</button></div>}
        {status === 'empty' && <p className={styles.status} role="status">Каталог пока пуст.</p>}
        {status === 'success' && (visibleProducts.length ? <ProductList products={visibleProducts} renderCard={(product) => <ProductCard product={product} isFavorite={favorites.includes(product.id)} onToggleFavorite={() => toggleFavorite(product.id)} label={favorites.includes(product.id) ? 'В избранном' : 'Добавить в избранное'} />} /> : <p role="status">По вашему запросу ничего не найдено. Измените поиск или категорию.</p>)}
      </section>
      <Modal title="Составной компонент" description="Modal получает заголовок и содержимое через props. Здесь он представлен как самостоятельный информационный блок." />
    </Layout>
  );
}

export default App;
