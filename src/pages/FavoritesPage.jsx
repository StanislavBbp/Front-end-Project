import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useFavorites } from '../context/FavoritesContext';
import { ProductList } from '../components/list/ProductList';
import { ProductCard } from '../components/card/ProductCard';
import styles from './Page.module.css';

export function FavoritesPage() {
  const { products, status, error, retry } = useProducts();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const favoriteProducts = useMemo(
    () => products.filter((product) => favoriteIds.includes(product.id)),
    [products, favoriteIds],
  );

  return (
    <>
      <div className={styles.pageHeading}>
        <p className={styles.eyebrow}>Избранное</p>
        <h1>Избранные товары</h1>
        <p>Товары, которые вы отметили в каталоге. Список сохраняется между визитами.</p>
      </div>
      {status === 'loading' && <p className={styles.status} role="status">Загружаем избранное…</p>}
      {status === 'error' && <div className={styles.status} role="alert"><p>{error}</p><button type="button" onClick={retry}>Повторить загрузку</button></div>}
      {(status === 'empty' || (status === 'success' && favoriteProducts.length === 0)) && (
        <div className={styles.status} role="status">
          <p>В избранном пока ничего нет.</p>
          <Link to="/catalog">Перейти в каталог</Link>
        </div>
      )}
      {status === 'success' && favoriteProducts.length > 0 && (
        <ProductList products={favoriteProducts} renderCard={(product) => <ProductCard product={product} isFavorite onToggleFavorite={() => toggleFavorite(product.id)} />} />
      )}
    </>
  );
}
