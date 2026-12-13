import styles from './Page.module.css';

export function ContactsPage() {
  return (
    <>
      <div className={styles.pageHeading}>
        <p className={styles.eyebrow}>Контакты</p>
        <h1>Как с нами связаться</h1>
        <p>Ответим на вопросы о товарах, заказах и сервисе.</p>
      </div>
      <section className={styles.status} aria-label="Контактная информация">
        <dl className={styles.contacts}>
          <dt>Телефон</dt><dd><a href="tel:+77270000000">+7 (727) 000-00-00</a></dd>
          <dt>E-mail</dt><dd><a href="mailto:support@techhome.example">support@techhome.example</a></dd>
          <dt>Адрес</dt><dd>г. Алматы, ул. Примерная, 1</dd>
          <dt>Часы работы</dt><dd>Пн–Пт 9:00–19:00, Сб 10:00–16:00</dd>
        </dl>
      </section>
    </>
  );
}
