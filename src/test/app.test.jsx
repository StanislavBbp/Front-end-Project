import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { ThemeProvider } from '../context/ThemeContext';
import { FavoritesProvider } from '../context/FavoritesContext';
import catalogData from '../../db.json';

const products = [
  { id: 1, title: 'Холодильник Nord', category: 'Холодильники', brand: 'Nord', price: '60 000 ₽', rating: '4,8', image: '/fridge.svg', description: 'Тихий и вместительный.' },
  { id: 2, title: 'Кофемашина Aroma', category: 'Кофемашины', brand: 'Aroma', price: '30 000 ₽', rating: '4,9', image: '/coffee.svg', description: 'Для дома.' },
];

function mockApi() {
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    if (url === '/api/products') return { ok: true, status: 200, json: async () => products };
    const match = url.match(/^\/api\/products\/(\d+)$/);
    if (match) {
      const product = products.find(({ id }) => id === Number(match[1]));
      return product ? { ok: true, status: 200, json: async () => product } : { ok: false, status: 404, json: async () => ({}) };
    }
    return { ok: false, status: 500, json: async () => ({}) };
  }));
}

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
  mockApi();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('catalog data', () => {
  it('contains nine products across the five appliance categories', () => {
    expect(catalogData.products).toHaveLength(9);
    expect(new Set(catalogData.products.map(({ category }) => category)).size).toBe(5);
  });
});

describe('routing', () => {
  it('shows the navigation menu with links to every section', () => {
    renderApp('/');
    const nav = screen.getByRole('navigation', { name: 'Основное меню' });
    ['Главная', 'Каталог', 'Избранное', 'Контакты'].forEach((name) => {
      expect(within(nav).getByRole('link', { name: new RegExp(`^${name}`) })).toBeInTheDocument();
    });
  });

  it('renders the 404 page for an unknown address', () => {
    renderApp('/no-such-page');
    expect(screen.getByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument();
  });

  it('opens product details by :id from the catalog', async () => {
    const user = userEvent.setup();
    renderApp('/catalog');
    await user.click(await screen.findByRole('link', { name: 'Кофемашина Aroma' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Кофемашина Aroma' })).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/products/2', expect.anything());
  });

  it('filters the catalog cards when a category is selected', async () => {
    const user = userEvent.setup();
    renderApp('/catalog');
    await screen.findByRole('heading', { name: 'Кофемашина Aroma' });
    await user.click(screen.getByRole('button', { name: 'Кофемашины' }));
    expect(screen.getByRole('heading', { name: 'Кофемашина Aroma' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Холодильник Nord' })).not.toBeInTheDocument();
    expect(screen.getByText('Найдено: 1')).toBeInTheDocument();
  });

  it('shows the feedback form on the contacts page', () => {
    renderApp('/contacts');
    expect(screen.getByRole('heading', { name: 'Напишите нам' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Отправить' })).toBeDisabled();
  });

  it('marks the current page in the menu', () => {
    renderApp('/catalog');
    const nav = screen.getByRole('navigation', { name: 'Основное меню' });
    expect(within(nav).getByRole('link', { name: 'Каталог' })).toHaveAttribute('aria-current', 'page');
  });

  it('shows a not-found state for a missing product id', async () => {
    renderApp('/catalog/999');
    expect(await screen.findByRole('heading', { name: 'Товар не найден' })).toBeInTheDocument();
  });
});

describe('favourites shared across pages', () => {
  it('shares favourites between the catalog, header and favourites page', async () => {
    const user = userEvent.setup();
    renderApp('/catalog');
    await user.click(await screen.findByRole('button', { name: 'Добавить Холодильник Nord в избранное' }));
    const nav = screen.getByRole('navigation', { name: 'Основное меню' });
    const favoritesLink = within(nav).getByRole('link', { name: /избранное/i });
    expect(favoritesLink).toHaveTextContent('1');
    await user.click(favoritesLink);
    expect(await screen.findByRole('heading', { name: 'Холодильник Nord' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Кофемашина Aroma' })).not.toBeInTheDocument();
  });
});
