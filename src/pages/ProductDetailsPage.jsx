import { Link, useParams } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useFavorites } from '../context/FavoritesContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { pluralizeReviews } from '../utils/format';
import styles from './Page.module.css';

export function ProductDetailsPage() {
  const { id } = useParams();
  const { product, status, error, retry } = useProduct(id);
  const { isFavorite, toggleFavorite } = useFavorites();
  usePageTitle(status === 'success' ? product.title : status === 'not-found' ? 'Product not found' : 'Product');

  return (
    <>
      <Link className={styles.backLink} to="/catalog">← Back to catalog</Link>
      {status === 'loading' && <p className={styles.status} role="status">Loading the product…</p>}
      {status === 'error' && <div className={styles.status} role="alert"><p>{error}</p><button type="button" onClick={retry}>Try again</button></div>}
      {status === 'not-found' && (
        <div className={styles.status} role="status">
          <h1>Product not found</h1>
          <p>There is no product with ID {id} in the catalog. It may have been removed.</p>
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
              <dt>Brand</dt><dd>{product.brand}</dd>
              <dt>Rating</dt><dd>{product.rating ? <><span aria-hidden="true">★ </span>{product.rating} out of 5 · {pluralizeReviews(product.reviews ?? 0)}</> : 'No ratings yet'}</dd>
            </dl>
            <p className={styles.detailsPrice}>{product.price}</p>
            <button type="button" className={styles.favoriteToggle} aria-pressed={isFavorite(product.id)} onClick={() => toggleFavorite(product.id)}>
              <span aria-hidden="true">{isFavorite(product.id) ? '♥ ' : '♡ '}</span>{isFavorite(product.id) ? 'In favorites' : 'Add to favorites'}
            </button>
            {product.specs?.length > 0 && (
              <section className={styles.specs} aria-labelledby="specs-title">
                <h2 id="specs-title">Specifications</h2>
                <dl>
                  {product.specs.map((spec) => (
                    <div key={spec.label} className={styles.specRow}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>
                  ))}
                </dl>
              </section>
            )}
          </div>
        </article>
      )}
    </>
  );
}
