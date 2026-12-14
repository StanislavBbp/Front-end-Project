import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useFavorites } from '../context/FavoritesContext';
import { ProductList } from '../components/list/ProductList';
import { ProductCard } from '../components/card/ProductCard';
import { Modal } from '../components/modal/Modal';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Page.module.css';

export function FavoritesPage() {
  usePageTitle('Избранное');
  const { products, status, error, retry } = useProducts();
  const { favoriteIds, toggleFavorite, clearFavorites } = useFavorites();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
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
        <>
          <h2 className="sr-only">Список избранного</h2>
          <div className={styles.toolbar}>
            <button type="button" className={styles.dangerButton} onClick={() => setIsConfirmOpen(true)}>Очистить избранное</button>
          </div>
          <ProductList products={favoriteProducts} renderCard={(product) => <ProductCard product={product} isFavorite onToggleFavorite={toggleFavorite} />} />
        </>
      )}
      <Modal isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)}>
        <Modal.Title>Очистить избранное?</Modal.Title>
        <Modal.Body>
          <p>Из избранного будут удалены все товары ({favoriteProducts.length}). Это действие нельзя отменить.</p>
        </Modal.Body>
        <Modal.Actions>
          <Modal.Close>Отмена</Modal.Close>
          <button type="button" className={styles.dangerButton} onClick={() => { clearFavorites(); setIsConfirmOpen(false); }}>Очистить</button>
        </Modal.Actions>
      </Modal>
    </>
  );
}
