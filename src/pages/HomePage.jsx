import { Link } from 'react-router-dom';
import { Modal } from '../components/modal/Modal';
import styles from './Page.module.css';

export function HomePage() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="page-title">
        <p className={styles.eyebrow}>TechHome</p>
        <h1 id="page-title">Бытовая техника для дома</h1>
        <p>Подберите холодильник, стиральную машину или кофемашину: ищите по названию, фильтруйте по категориям и сохраняйте понравившиеся модели в избранное.</p>
        <div className={styles.actions}>
          <Link className={styles.primaryLink} to="/catalog">Перейти в каталог</Link>
          <Link className={styles.secondaryLink} to="/contacts">Задать вопрос</Link>
        </div>
      </section>
      <Modal title="Избранное сохраняется" description="Отмеченные товары доступны на странице «Избранное» и не пропадают после перезагрузки. Тема оформления тоже запоминается." />
    </>
  );
}
