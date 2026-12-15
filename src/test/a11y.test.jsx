import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { ThemeProvider } from '../context/ThemeContext';
import { FavoritesProvider } from '../context/FavoritesContext';

const products = [
  { id: 1, title: 'Nord Refrigerator', category: 'Refrigerators', brand: 'Nord', price: '60,000 ₸', rating: '4.8', image: '/fridge.svg', description: 'Quiet.' },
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
    const skipLink = screen.getByRole('link', { name: 'Skip to content' });
    expect(skipLink).toHaveFocus();
    expect(skipLink).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
  });

  it('uses landmarks: header, navigation, main and footer', () => {
    renderApp('/');
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main menu' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('moves focus to the main content and updates the title after navigation', async () => {
    const user = userEvent.setup();
    renderApp('/');
    expect(document.title).toBe('Home appliances — TechHome');
    await user.click(screen.getByRole('link', { name: 'Contacts' }));
    expect(screen.getByRole('main')).toHaveFocus();
    expect(document.title).toBe('Contacts — TechHome');
  });

  it('keeps focus where it is on the first page load', () => {
    renderApp('/catalog');
    expect(screen.getByRole('main')).not.toHaveFocus();
  });

  it('announces the favourites count as text, not only as a badge', () => {
    window.localStorage.setItem('techhome-favorites', JSON.stringify([1, 2]));
    renderApp('/');
    const nav = screen.getByRole('navigation', { name: 'Main menu' });
    expect(within(nav).getByRole('link', { name: /Favorites.*items: 2/ })).toBeInTheDocument();
  });

  it('gives product images alt text and keeps heading levels in order', async () => {
    window.localStorage.setItem('techhome-favorites', JSON.stringify([1]));
    renderApp('/favorites');
    expect(await screen.findByRole('img', { name: 'Nord Refrigerator' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Favorite products' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Favorites list' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Nord Refrigerator' })).toBeInTheDocument();
  });
});
