import { Link, useParams } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useFavorites } from '../context/FavoritesContext';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Page.module.css';

export function ProductDetailsPage() {
  const { id } = useParams();
  const { product, status, error, retry } = useProduct(id);
  const { isFavorite, toggleFavorite } = useFavorites();
  usePageTitle(status === 'success' ? product.title : status === 'not-found' ? 'Товар не найден' : 'Товар');

  return (
    <>
      <Link className={styles.backLink} to="/catalog">← Назад в каталог</Link>
      {status === 'loading' && <p className={styles.status} role="status">Загружаем товар…</p>}
      {status === 'error' && <div className={styles.status} role="alert"><p>{error}</p><button type="button" onClick={retry}>Повторить загрузку</button></div>}
      {status === 'not-found' && (
        <div className={styles.status} role="status">
          <h1>Товар не найден</h1>
          <p>Товара с номером {id} нет в каталоге. Возможно, он был удалён.</p>
        </div>
      )}
      {status === 'success' && (
        <article className={styles.details} aria-labelledby="product-title">
          <img className={styles.detailsImage} src={product.image} alt={product.title} width="320" height="240" />
          <div className={styles.detailsInfo}>
            <p className={styles.eyebrow}>{product.category}</p>
            <h1 id="product-title">{product.title}</h1>
            <p>{product.description}</p>
            <dl>
              <dt>Бренд</dt><dd>{product.brand}</dd>
              <dt>Рейтинг</dt><dd>★ {product.rating}</dd>
            </dl>
            <p className={styles.detailsPrice}>{product.price}</p>
            <button type="button" className={styles.favoriteToggle} aria-pressed={isFavorite(product.id)} onClick={() => toggleFavorite(product.id)}>
              {isFavorite(product.id) ? '♥ В избранном' : '♡ Добавить в избранное'}
            </button>
          </div>
        </article>
      )}
    </>
  );
}
