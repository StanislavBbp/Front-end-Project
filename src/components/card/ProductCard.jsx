import { memo } from 'react';
import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';

function ProductCardView({ product, isFavorite = false, onToggleFavorite }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageLink}><img src={product.image} alt={product.title} width="320" height="240" className={styles.image} loading="lazy" /></div>
      <div className={styles.body}>
        <div className={styles.metaRow}><span className={styles.category}>{product.category}</span><span className={styles.rating}>★ {product.rating}</span></div>
        <h3 className={styles.title}><Link className={styles.titleLink} to={`/catalog/${product.id}`}>{product.title}</Link></h3><p className={styles.power}>{product.brand}</p><p className={styles.description}>{product.description}</p>
        <div className={styles.footer}><span className={styles.price}>{product.price}</span><button type="button" className={styles.favoriteButton} aria-pressed={isFavorite} aria-label={isFavorite ? `Удалить ${product.title} из избранного` : `Добавить ${product.title} в избранное`} onClick={() => onToggleFavorite?.(product.id)}>{isFavorite ? '♥ В избранном' : '♡ В избранное'}</button></div>
      </div>
    </article>
  );
}

export const ProductCard = memo(ProductCardView);
