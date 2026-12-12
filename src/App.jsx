import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Layout } from './components/layout/Layout';
import { FilterPanel } from './components/filter/FilterPanel';
import { ProductList } from './components/list/ProductList';
import { Modal } from './components/modal/Modal';
import styles from './App.module.css';

const sampleProducts = [
  { id: 1, title: 'Холодильник Nord Frost 340', category: 'Холодильники', brand: 'Nord', price: '64 990 ₽', rating: '4,8', image: '/images/fridge-silver.svg', description: 'Вместительная модель с удобной системой хранения.' },
  { id: 2, title: 'Стиральная машина Aqua 7', category: 'Стиральные машины', brand: 'Aqua', price: '42 490 ₽', rating: '4,7', image: '/images/washer-white.svg', description: 'Компактная техника для повседневного использования.' },
  { id: 3, title: 'Кофемашина Aroma One', category: 'Кофемашины', brand: 'Aroma', price: '31 990 ₽', rating: '4,9', image: '/images/coffee-black.svg', description: 'Кофемашина для приготовления напитков дома.' },
];

export function App() {
  return (
    <Layout header={<Header />} footer={<Footer />}>
      <section className={styles.intro} aria-labelledby="page-title">
        <p className={styles.eyebrow}>Галерея компонентов</p>
        <h1 id="page-title">Архитектура TechHome</h1>
        <p>Переиспользуемые блоки получают данные через props, а экран собирается из небольших компонентов.</p>
      </section>
      <FilterPanel categories={['Холодильники', 'Стиральные машины', 'Кофемашины']} />
      <section className={styles.catalog} aria-labelledby="catalog-title">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Композиция компонентов</p><h2 id="catalog-title">Примеры карточек</h2></div><span className={styles.count}>3 демонстрационных элемента</span></div>
        <ProductList products={sampleProducts} />
      </section>
      <Modal title="Составной компонент" description="Modal получает заголовок и содержимое через props. Здесь он представлен как самостоятельный информационный блок." />
    </Layout>
  );
}

export default App;
