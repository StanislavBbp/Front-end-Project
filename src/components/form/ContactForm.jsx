import { useState } from 'react';
import { MESSAGE_MAX_LENGTH, TOPICS, validateContactForm } from '../../utils/validation';
import styles from './ContactForm.module.css';

const EMPTY_FORM = { name: '', email: '', topic: '', message: '', agree: false };

export function ContactForm({ onSubmit }) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');

  const errors = validateContactForm(values);
  const isValid = Object.keys(errors).length === 0;
  const isSubmitting = status === 'submitting';

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isValid || isSubmitting) return;
    setStatus('submitting');
    setSubmitError('');
    try {
      await onSubmit({ ...values, name: values.name.trim(), email: values.email.trim(), message: values.message.trim() });
      setStatus('success');
    } catch (error) {
      setSubmitError(error.message || 'Не удалось отправить сообщение.');
      setStatus('idle');
    }
  };

  const resetForm = () => {
    setValues(EMPTY_FORM);
    setTouched({});
    setStatus('idle');
  };

  if (status === 'success') {
    return (
      <div className={styles.success} role="status">
        <h2>Спасибо, {values.name.trim()}!</h2>
        <p>Сообщение отправлено. Мы ответим на {values.email.trim()} в течение рабочего дня.</p>
        <button type="button" className={styles.secondaryButton} onClick={resetForm}>Отправить ещё одно сообщение</button>
      </div>
    );
  }

  const fieldError = (name) => (touched[name] ? errors[name] : undefined);
  const describedBy = (name, extra) => [fieldError(name) ? `${name}-error` : null, extra].filter(Boolean).join(' ') || undefined;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-describedby="form-hint">
      <p id="form-hint" className={styles.hint}>Все поля обязательны. Кнопка станет активной, когда форма будет заполнена без ошибок.</p>

      <div className={styles.field}>
        <label htmlFor="name">Имя</label>
        <input id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={handleChange} onBlur={handleBlur} aria-invalid={Boolean(fieldError('name'))} aria-describedby={describedBy('name')} />
        {fieldError('name') && <p id="name-error" className={styles.error}>{fieldError('name')}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} aria-invalid={Boolean(fieldError('email'))} aria-describedby={describedBy('email')} />
        {fieldError('email') && <p id="email-error" className={styles.error}>{fieldError('email')}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="topic">Тема обращения</label>
        <select id="topic" name="topic" value={values.topic} onChange={handleChange} onBlur={handleBlur} aria-invalid={Boolean(fieldError('topic'))} aria-describedby={describedBy('topic')}>
          <option value="">Выберите тему</option>
          {TOPICS.map((topic) => <option key={topic.value} value={topic.value}>{topic.label}</option>)}
        </select>
        {fieldError('topic') && <p id="topic-error" className={styles.error}>{fieldError('topic')}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Сообщение</label>
        <textarea id="message" name="message" rows={5} value={values.message} onChange={handleChange} onBlur={handleBlur} aria-invalid={Boolean(fieldError('message'))} aria-describedby={describedBy('message', 'message-counter')} />
        <p id="message-counter" className={styles.counter}>{values.message.trim().length} / {MESSAGE_MAX_LENGTH}</p>
        {fieldError('message') && <p id="message-error" className={styles.error}>{fieldError('message')}</p>}
      </div>

      <div className={styles.checkboxField}>
        <input id="agree" name="agree" type="checkbox" checked={values.agree} onChange={handleChange} onBlur={handleBlur} aria-invalid={Boolean(fieldError('agree'))} aria-describedby={describedBy('agree')} />
        <label htmlFor="agree">Согласен на обработку персональных данных</label>
        {fieldError('agree') && <p id="agree-error" className={styles.error}>{fieldError('agree')}</p>}
      </div>

      {submitError && <p className={styles.submitError} role="alert">{submitError}</p>}

      <button type="submit" className={styles.submitButton} disabled={!isValid || isSubmitting}>
        {isSubmitting ? 'Отправляем…' : 'Отправить'}
      </button>
    </form>
  );
}
