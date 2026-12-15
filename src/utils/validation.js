const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const TOPICS = [
  { value: 'order', label: 'Order question' },
  { value: 'product', label: 'Product advice' },
  { value: 'service', label: 'Service and repair' },
  { value: 'other', label: 'Other' },
];

export const MESSAGE_MAX_LENGTH = 500;

export function validateContactForm({ name = '', email = '', topic = '', message = '', agree = false }) {
  const errors = {};
  const trimmedName = name.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName) errors.name = 'Enter your name.';
  else if (trimmedName.length < 2) errors.name = 'Name must be at least 2 characters long.';

  if (!email.trim()) errors.email = 'Enter your email.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email, for example name@example.com.';

  if (!topic) errors.topic = 'Choose a subject.';

  if (!trimmedMessage) errors.message = 'Write a message.';
  else if (trimmedMessage.length < 10) errors.message = 'Message must be at least 10 characters long.';
  else if (trimmedMessage.length > MESSAGE_MAX_LENGTH) errors.message = `Message must not exceed ${MESSAGE_MAX_LENGTH} characters.`;

  if (!agree) errors.agree = 'Please agree to the processing of your data.';

  return errors;
}
