import { ProductCard } from '../card/ProductCard';
import styles from './ProductList.module.css';

export function ProductList({ products, renderCard = (product) => <ProductCard product={product} /> }) {
  return <ul id="catalog" className={styles.grid} aria-label="Демонстрационные карточки товаров">{products.map((product) => <li key={product.id}>{renderCard(product)}</li>)}</ul>;
}
