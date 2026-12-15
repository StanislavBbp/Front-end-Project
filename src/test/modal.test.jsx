import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Modal } from '../components/modal/Modal';
import { FavoritesProvider } from '../context/FavoritesContext';
import { FavoritesPage } from '../pages/FavoritesPage';

function ModalHarness({ onClose = () => {} }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => {
    onClose();
    setIsOpen(false);
  };
  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)}>Open</button>
      <Modal isOpen={isOpen} onClose={close}>
        <Modal.Title>Confirmation</Modal.Title>
        <Modal.Body><p>Dialog text</p></Modal.Body>
        <Modal.Actions>
          <Modal.Close>Cancel</Modal.Close>
          <button type="button">OK</button>
        </Modal.Actions>
      </Modal>
    </>
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('compound Modal', () => {
  it('renders nothing while closed', () => {
    render(<ModalHarness />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens an accessible dialog and moves focus inside', async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    const dialog = screen.getByRole('dialog', { name: 'Confirmation' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleDescription('Dialog text');
    expect(within(dialog).getByRole('button', { name: 'Cancel' })).toHaveFocus();
  });

  it('closes with Escape and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ModalHarness onClose={onClose} />);
    const trigger = screen.getByRole('button', { name: 'Open' });
    await user.click(trigger);
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledOnce();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('keeps Tab focus inside the dialog', async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    await user.tab();
    expect(screen.getByRole('button', { name: 'OK' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
  });

  it('closes from Modal.Close', async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('throws a clear error when a part is used outside <Modal>', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Modal.Title>No dialog</Modal.Title>)).toThrow(/inside <Modal>/);
    vi.mocked(console.error).mockRestore();
  });
});

describe('clearing favourites through the confirmation modal', () => {
  const products = [
    { id: 1, title: 'Nord Refrigerator', category: 'Refrigerators', brand: 'Nord', price: '60,000 ₸', rating: '4.8', image: '/fridge.svg', description: 'Quiet.' },
    { id: 2, title: 'Aroma Coffee Machine', category: 'Coffee machines', brand: 'Aroma', price: '30,000 ₸', rating: '4.9', image: '/coffee.svg', description: 'For the home.' },
  ];

  beforeEach(() => {
    window.localStorage.setItem('techhome-favorites', JSON.stringify([1, 2]));
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => products }));
  });

  function renderFavorites() {
    return render(
      <MemoryRouter>
        <FavoritesProvider>
          <FavoritesPage />
        </FavoritesProvider>
      </MemoryRouter>,
    );
  }

  it('keeps favourites when the user cancels', async () => {
    const user = userEvent.setup();
    renderFavorites();
    await user.click(await screen.findByRole('button', { name: 'Clear favorites' }));
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.getByRole('heading', { name: 'Nord Refrigerator' })).toBeInTheDocument();
  });

  it('removes every favourite after confirmation', async () => {
    const user = userEvent.setup();
    renderFavorites();
    await user.click(await screen.findByRole('button', { name: 'Clear favorites' }));
    const dialog = screen.getByRole('dialog', { name: 'Clear favorites?' });
    await user.click(within(dialog).getByRole('button', { name: 'Clear' }));
    expect(screen.getByText('Your favorites list is empty.')).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('techhome-favorites'))).toEqual([]);
  });
});
