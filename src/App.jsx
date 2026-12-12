import { useMemo, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Layout } from './components/layout/Layout';
import { FilterPanel } from './components/filter/FilterPanel';
import { ProductList } from './components/list/ProductList';
import { ProductCard } from './components/card/ProductCard';
import { Modal } from './components/modal/Modal';
import styles from './App.module.css';
import { filterAndSortProducts } from './utils/catalog.js';

const sampleProducts = [
  { id: 1, title: 'Холодильник Nord Frost 340', category: 'Холодильники', brand: 'Nord', price: '64 990 ₽', rating: '4,8', image: '/images/fridge-silver.svg', description: 'Вместительная модель с удобной системой хранения.' },
  { id: 2, title: 'Стиральная машина Aqua 7', category: 'Стиральные машины', brand: 'Aqua', price: '42 490 ₽', rating: '4,7', image: '/images/washer-white.svg', description: 'Компактная техника для повседневного использования.' },
  { id: 3, title: 'Кофемашина Aroma One', category: 'Кофемашины', brand: 'Aroma', price: '31 990 ₽', rating: '4,9', image: '/images/coffee-black.svg', description: 'Кофемашина для приготовления напитков дома.' },
];

export function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все категории');
  const [sortBy, setSortBy] = useState('popular');
  const [favorites, setFavorites] = useState([]);
  const categories = [...new Set(sampleProducts.map((product) => product.category))];
  const visibleProducts = useMemo(
    () => filterAndSortProducts(sampleProducts, { query, category, sortBy, favoritesOnly: false }),
    [query, category, sortBy],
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
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Композиция компонентов</p><h2 id="catalog-title">Каталог бытовой техники</h2></div><span className={styles.count} aria-live="polite">Найдено: {visibleProducts.length}</span></div>
        {visibleProducts.length ? <ProductList products={visibleProducts} renderCard={(product) => <ProductCard product={product} isFavorite={favorites.includes(product.id)} onToggleFavorite={() => toggleFavorite(product.id)} label={favorites.includes(product.id) ? 'В избранном' : 'Добавить в избранное'} />} /> : <p role="status">По вашему запросу ничего не найдено. Измените поиск или категорию.</p>}
      </section>
      <Modal title="Составной компонент" description="Modal получает заголовок и содержимое через props. Здесь он представлен как самостоятельный информационный блок." />
    </Layout>
  );
}

export default App;
