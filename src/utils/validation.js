const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const TOPICS = [
  { value: 'order', label: 'Вопрос о заказе' },
  { value: 'product', label: 'Консультация по товару' },
  { value: 'service', label: 'Сервис и ремонт' },
  { value: 'other', label: 'Другое' },
];

export const MESSAGE_MAX_LENGTH = 500;

export function validateContactForm({ name = '', email = '', topic = '', message = '', agree = false }) {
  const errors = {};
  const trimmedName = name.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName) errors.name = 'Введите имя.';
  else if (trimmedName.length < 2) errors.name = 'Имя должно быть не короче 2 символов.';

  if (!email.trim()) errors.email = 'Введите e-mail.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Введите корректный e-mail, например name@mail.ru.';

  if (!topic) errors.topic = 'Выберите тему обращения.';

  if (!trimmedMessage) errors.message = 'Напишите сообщение.';
  else if (trimmedMessage.length < 10) errors.message = 'Сообщение должно быть не короче 10 символов.';
  else if (trimmedMessage.length > MESSAGE_MAX_LENGTH) errors.message = `Сообщение не должно превышать ${MESSAGE_MAX_LENGTH} символов.`;

  if (!agree) errors.agree = 'Нужно согласие на обработку данных.';

  return errors;
}
