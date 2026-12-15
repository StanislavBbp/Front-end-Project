import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from '../components/form/ContactForm';
import { validateContactForm } from '../utils/validation';

afterEach(cleanup);

describe('contact form', () => {
  const valid = { name: 'Anna', email: 'anna@example.com', topic: 'order', message: 'When will my order arrive?', agree: true };

  it('validates every field', () => {
    expect(validateContactForm(valid)).toEqual({});
    expect(Object.keys(validateContactForm({}))).toEqual(['name', 'email', 'topic', 'message', 'agree']);
    expect(validateContactForm({ ...valid, email: 'anna@' }).email).toMatch(/valid/);
  });

  it('shows inline errors and keeps submit disabled while invalid', async () => {
    const user = userEvent.setup();
    render(<ContactForm onSubmit={vi.fn()} />);
    const submit = screen.getByRole('button', { name: 'Send' });
    expect(submit).toBeDisabled();
    const email = screen.getByLabelText('E-mail');
    await user.type(email, 'wrong');
    expect(screen.getByText(/enter a valid email/i)).toBeInTheDocument();
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(submit).toBeDisabled();
  });

  it('submits valid data and shows the success state', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue({ id: 1 });
    render(<ContactForm onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText('Name'), valid.name);
    await user.type(screen.getByLabelText('E-mail'), valid.email);
    await user.selectOptions(screen.getByLabelText('Subject'), valid.topic);
    await user.type(screen.getByLabelText('Message'), valid.message);
    await user.click(screen.getByLabelText(/i agree/i));
    const submit = screen.getByRole('button', { name: 'Send' });
    expect(submit).toBeEnabled();
    await user.click(submit);
    expect(onSubmit).toHaveBeenCalledWith(valid);
    expect(await screen.findByRole('heading', { name: 'Thank you, Anna!' })).toBeInTheDocument();
  });

  it('shows a server error and lets the user try again', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockRejectedValue(new Error('Server unavailable'));
    render(<ContactForm onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText('Name'), valid.name);
    await user.type(screen.getByLabelText('E-mail'), valid.email);
    await user.selectOptions(screen.getByLabelText('Subject'), valid.topic);
    await user.type(screen.getByLabelText('Message'), valid.message);
    await user.click(screen.getByLabelText(/i agree/i));
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Server unavailable');
    expect(screen.getByRole('button', { name: 'Send' })).toBeEnabled();
  });
});
