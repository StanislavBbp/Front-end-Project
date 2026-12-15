import { ContactForm } from '../components/form/ContactForm';
import { sendFeedback } from '../services/api';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Page.module.css';

export function ContactsPage() {
  usePageTitle('Contacts');
  return (
    <>
      <div className={styles.pageHeading}>
        <p className={styles.eyebrow}>Contacts</p>
        <h1>How to reach us</h1>
        <p>We answer questions about products, orders and service within one business day.</p>
      </div>
      <div className={styles.contactsLayout}>
        <section aria-labelledby="feedback-title">
          <h2 id="feedback-title" className={styles.sectionTitle}>Write to us</h2>
          <ContactForm onSubmit={sendFeedback} />
        </section>
        <section className={styles.status} aria-labelledby="contacts-title">
          <h2 id="contacts-title" className={styles.sectionTitle}>Contact details</h2>
          <dl className={styles.contacts}>
            <dt>Phone</dt><dd><a href="tel:+77270000000">+7 (727) 000-00-00</a></dd>
            <dt>Email</dt><dd><a href="mailto:support@techhome.example">support@techhome.example</a></dd>
            <dt>Address</dt><dd>1 Primernaya St., Almaty</dd>
            <dt>Opening hours</dt><dd>Mon–Fri 9:00–19:00, Sat 10:00–16:00</dd>
          </dl>
        </section>
      </div>
    </>
  );
}
