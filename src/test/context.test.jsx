import '@testing-library/jest-dom/vitest';
import { act, cleanup, render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { FavoritesProvider, useFavorites } from '../context/FavoritesContext';
import { Header } from '../components/layout/Header';

function Providers({ children }) {
  return (
    <MemoryRouter>
      <ThemeProvider initialTheme="light">
        <FavoritesProvider>{children}</FavoritesProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}

beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe('ThemeContext', () => {
  it('switches the theme, applies it to <html> and saves it', async () => {
    const user = userEvent.setup();
    render(<Header />, { wrapper: Providers });
    const toggle = screen.getByRole('button', { name: 'Dark theme' });
    await user.click(toggle);
    expect(toggle).toHaveAccessibleName('Light theme');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem('techhome-theme')).toBe('dark');
    await user.click(toggle);
    expect(toggle).toHaveAccessibleName('Dark theme');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('throws a clear error outside the provider', () => {
    expect(() => renderHook(() => useTheme())).toThrow(/ThemeProvider/);
  });
});

describe('FavoritesContext', () => {
  it('adds and removes favourites and persists them', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper: Providers });
    act(() => result.current.toggleFavorite(3));
    expect(result.current.isFavorite(3)).toBe(true);
    expect(result.current.count).toBe(1);
    expect(JSON.parse(window.localStorage.getItem('techhome-favorites'))).toEqual([3]);
    act(() => result.current.toggleFavorite(3));
    expect(result.current.count).toBe(0);
  });

  it('shares the same favourites with every component, e.g. the header counter', () => {
    window.localStorage.setItem('techhome-favorites', JSON.stringify([1, 2]));
    render(<Header />, { wrapper: Providers });
    expect(screen.getByRole('link', { name: /favorites/i })).toHaveTextContent('2');
  });
});
