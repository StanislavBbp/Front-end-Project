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
  { id: 1, title: 'Nord Refrigerator', category: 'Refrigerators', brand: 'Nord', price: '60,000 ₸', rating: '4.8', image: '/fridge.svg', description: 'Quiet and spacious.' },
  { id: 2, title: 'Aroma Coffee Machine', category: 'Coffee machines', brand: 'Aroma', price: '30,000 ₸', rating: '4.9', image: '/coffee.svg', description: 'For the home.' },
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
    const nav = screen.getByRole('navigation', { name: 'Main menu' });
    ['Home', 'Catalog', 'Favorites', 'Contacts'].forEach((name) => {
      expect(within(nav).getByRole('link', { name: new RegExp(`^${name}`) })).toBeInTheDocument();
    });
  });

  it('renders the 404 page for an unknown address', () => {
    renderApp('/no-such-page');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });

  it('opens product details by :id from the catalog', async () => {
    const user = userEvent.setup();
    renderApp('/catalog');
    await user.click(await screen.findByRole('link', { name: 'Aroma Coffee Machine' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Aroma Coffee Machine' })).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/products/2', expect.anything());
  });

  it('filters the catalog cards when a category is selected', async () => {
    const user = userEvent.setup();
    renderApp('/catalog');
    await screen.findByRole('heading', { name: 'Aroma Coffee Machine' });
    await user.click(screen.getByRole('button', { name: 'Coffee machines' }));
    expect(screen.getByRole('heading', { name: 'Aroma Coffee Machine' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Nord Refrigerator' })).not.toBeInTheDocument();
    expect(screen.getByText('Found: 1')).toBeInTheDocument();
  });

  it('shows the feedback form on the contacts page', () => {
    renderApp('/contacts');
    expect(screen.getByRole('heading', { name: 'Write to us' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
  });

  it('marks the current page in the menu', () => {
    renderApp('/catalog');
    const nav = screen.getByRole('navigation', { name: 'Main menu' });
    expect(within(nav).getByRole('link', { name: 'Catalog' })).toHaveAttribute('aria-current', 'page');
  });

  it('shows a not-found state for a missing product id', async () => {
    renderApp('/catalog/999');
    expect(await screen.findByRole('heading', { name: 'Product not found' })).toBeInTheDocument();
  });
});

describe('favourites shared across pages', () => {
  it('shares favourites between the catalog, header and favourites page', async () => {
    const user = userEvent.setup();
    renderApp('/catalog');
    await user.click(await screen.findByRole('button', { name: 'Add to favorites: Nord Refrigerator' }));
    const nav = screen.getByRole('navigation', { name: 'Main menu' });
    const favoritesLink = within(nav).getByRole('link', { name: /favorites/i });
    expect(favoritesLink).toHaveTextContent('1');
    await user.click(favoritesLink);
    expect(await screen.findByRole('heading', { name: 'Nord Refrigerator' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Aroma Coffee Machine' })).not.toBeInTheDocument();
  });
});
