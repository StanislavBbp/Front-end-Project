import { ProductCard } from '../card/ProductCard';
import styles from './ProductList.module.css';

export function ProductList({ products, renderCard = (product) => <ProductCard product={product} /> }) {
  return <ul className={styles.grid} aria-label="Список товаров">{products.map((product) => <li key={product.id}>{renderCard(product)}</li>)}</ul>;
}
