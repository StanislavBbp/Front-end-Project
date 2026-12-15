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
  usePageTitle('Favorites');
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
        <p className={styles.eyebrow}>Favorites</p>
        <h1>Favorite products</h1>
        <p>Products you marked in the catalog. The list is kept between visits.</p>
      </div>
      {status === 'loading' && <p className={styles.status} role="status">Loading favorites…</p>}
      {status === 'error' && <div className={styles.status} role="alert"><p>{error}</p><button type="button" onClick={retry}>Try again</button></div>}
      {(status === 'empty' || (status === 'success' && favoriteProducts.length === 0)) && (
        <div className={styles.status} role="status">
          <p>Your favorites list is empty.</p>
          <Link to="/catalog">Go to the catalog</Link>
        </div>
      )}
      {status === 'success' && favoriteProducts.length > 0 && (
        <>
          <h2 className="sr-only">Favorites list</h2>
          <div className={styles.toolbar}>
            <button type="button" className={styles.dangerButton} onClick={() => setIsConfirmOpen(true)}>Clear favorites</button>
          </div>
          <ProductList products={favoriteProducts} renderCard={(product) => <ProductCard product={product} isFavorite onToggleFavorite={toggleFavorite} />} />
        </>
      )}
      <Modal isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)}>
        <Modal.Title>Clear favorites?</Modal.Title>
        <Modal.Body>
          <p>All products ({favoriteProducts.length}) will be removed from favorites. This cannot be undone.</p>
        </Modal.Body>
        <Modal.Actions>
          <Modal.Close>Cancel</Modal.Close>
          <button type="button" className={styles.dangerButton} onClick={() => { clearFavorites(); setIsConfirmOpen(false); }}>Clear</button>
        </Modal.Actions>
      </Modal>
    </>
  );
}
