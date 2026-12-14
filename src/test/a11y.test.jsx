import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { ThemeProvider } from '../context/ThemeContext';
import { FavoritesProvider } from '../context/FavoritesContext';

const products = [
  { id: 1, title: 'Холодильник Nord', category: 'Холодильники', brand: 'Nord', price: '60 000 ₽', rating: '4,8', image: '/fridge.svg', description: 'Тихий.' },
];

function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ThemeProvider initialTheme="light">
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </ThemeProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => products }));
  vi.stubGlobal('scrollTo', vi.fn());
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('accessibility (F12)', () => {
  it('starts with a skip link to the main content', async () => {
    const user = userEvent.setup();
    renderApp('/');
    await user.tab();
    const skipLink = screen.getByRole('link', { name: 'Перейти к содержимому' });
    expect(skipLink).toHaveFocus();
    expect(skipLink).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
  });

  it('uses landmarks: header, navigation, main and footer', () => {
    renderApp('/');
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Основное меню' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('moves focus to the main content and updates the title after navigation', async () => {
    const user = userEvent.setup();
    renderApp('/');
    expect(document.title).toBe('Бытовая техника для дома — TechHome');
    await user.click(screen.getByRole('link', { name: 'Контакты' }));
    expect(screen.getByRole('main')).toHaveFocus();
    expect(document.title).toBe('Контакты — TechHome');
  });

  it('keeps focus where it is on the first page load', () => {
    renderApp('/catalog');
    expect(screen.getByRole('main')).not.toHaveFocus();
  });

  it('announces the favourites count as text, not only as a badge', () => {
    window.localStorage.setItem('techhome-favorites', JSON.stringify([1, 2]));
    renderApp('/');
    const nav = screen.getByRole('navigation', { name: 'Основное меню' });
    expect(within(nav).getByRole('link', { name: /Избранное.*товаров: 2/ })).toBeInTheDocument();
  });

  it('gives product images alt text and keeps heading levels in order', async () => {
    window.localStorage.setItem('techhome-favorites', JSON.stringify([1]));
    renderApp('/favorites');
    expect(await screen.findByRole('img', { name: 'Холодильник Nord' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Избранные товары' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Список избранного' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Холодильник Nord' })).toBeInTheDocument();
  });
});
