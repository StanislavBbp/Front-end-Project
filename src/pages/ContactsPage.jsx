import { ContactForm } from '../components/form/ContactForm';
import { sendFeedback } from '../services/api';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Page.module.css';

export function ContactsPage() {
  usePageTitle('Контакты');
  return (
    <>
      <div className={styles.pageHeading}>
        <p className={styles.eyebrow}>Контакты</p>
        <h1>Как с нами связаться</h1>
        <p>Ответим на вопросы о товарах, заказах и сервисе в течение рабочего дня.</p>
      </div>
      <div className={styles.contactsLayout}>
        <section aria-labelledby="feedback-title">
          <h2 id="feedback-title" className={styles.sectionTitle}>Напишите нам</h2>
          <ContactForm onSubmit={sendFeedback} />
        </section>
        <section className={styles.status} aria-labelledby="contacts-title">
          <h2 id="contacts-title" className={styles.sectionTitle}>Контактная информация</h2>
          <dl className={styles.contacts}>
            <dt>Телефон</dt><dd><a href="tel:+77270000000">+7 (727) 000-00-00</a></dd>
            <dt>E-mail</dt><dd><a href="mailto:support@techhome.example">support@techhome.example</a></dd>
            <dt>Адрес</dt><dd>г. Алматы, ул. Примерная, 1</dd>
            <dt>Часы работы</dt><dd>Пн–Пт 9:00–19:00, Сб 10:00–16:00</dd>
          </dl>
        </section>
      </div>
    </>
  );
}
