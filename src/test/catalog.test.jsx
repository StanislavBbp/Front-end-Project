import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ProductCard } from '../components/card/ProductCard';
import { FilterPanel } from '../components/filter/FilterPanel';
import { Modal } from '../components/modal/Modal';
import { filterAndSortProducts } from '../utils/catalog';
import { fetchProducts } from '../services/api';
import { useDebounce } from '../hooks/useDebounce';
import { useProducts } from '../hooks/useProducts';

const products = [
  { id: 1, title: 'Холодильник Nord', category: 'Холодильники', brand: 'Nord', price: '60 000 ₽', rating: '4,8', image: '/fridge.svg', description: 'Тихий и вместительный.' },
  { id: 2, title: 'Кофемашина Aroma', category: 'Кофемашины', brand: 'Aroma', price: '30 000 ₽', rating: '4,9', image: '/coffee.svg', description: 'Для дома.' },
];

afterEach(cleanup);

describe('filterAndSortProducts', () => {
  it('filters by product name and brand, ignoring case', () => {
    expect(filterAndSortProducts(products, { query: 'NORD' })).toEqual([products[0]]);
  });

  it('filters products by category', () => {
    expect(filterAndSortProducts(products, { category: 'Кофемашины' })).toEqual([products[1]]);
  });

  it('sorts prices ascending', () => {
    expect(filterAndSortProducts(products, { sortBy: 'price-asc' }).map(({ id }) => id)).toEqual([2, 1]);
  });
});

describe('side effects and data hooks', () => {
  it('fetches products from the REST endpoint and parses JSON', async () => {
    const mockFetch = vi.fn().mockResolvedValue({ ok: true, json: async () => products });
    vi.stubGlobal('fetch', mockFetch);
    await expect(fetchProducts()).resolves.toEqual(products);
    expect(mockFetch).toHaveBeenCalledWith('/api/products', { signal: undefined });
    vi.unstubAllGlobals();
  });

  it('moves from error to empty after retrying a failed request', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce({ ok: true, json: async () => [] }));
    const { result } = renderHook(() => useProducts());
    await waitFor(() => expect(result.current.status).toBe('error'));
    act(() => result.current.retry());
    await waitFor(() => expect(result.current.status).toBe('empty'));
    vi.unstubAllGlobals();
  });

  it('clears the previous debounce timer when the value changes', () => {
    vi.useFakeTimers();
    const { result, rerender, unmount } = renderHook(({ value }) => useDebounce(value, 300), { initialProps: { value: 'first' } });
    rerender({ value: 'second' });
    act(() => vi.advanceTimersByTime(300));
    expect(result.current).toBe('second');
    unmount();
    expect(vi.getTimerCount()).toBe(0);
    vi.useRealTimers();
  });

  it('aborts the in-flight request when the hook unmounts', () => {
    let requestSignal;
    vi.stubGlobal('fetch', vi.fn((_url, { signal }) => {
      requestSignal = signal;
      return new Promise(() => {});
    }));
    const { unmount } = renderHook(() => useProducts());
    expect(requestSignal.aborted).toBe(false);
    unmount();
    expect(requestSignal.aborted).toBe(true);
    vi.unstubAllGlobals();
  });
});

describe('reusable components', () => {
  it('renders product information and favorite action', () => {
    render(<ProductCard product={products[0]} />, { wrapper: MemoryRouter });
    expect(screen.getByRole('heading', { name: products[0].title })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /добавить .* в избранное/i })).toBeInTheDocument();
  });

  it('renders compound modal parts', () => {
    render(
      <Modal isOpen onClose={() => {}}>
        <Modal.Title>Доставка</Modal.Title>
        <Modal.Body><p>Завтра</p></Modal.Body>
      </Modal>,
    );
    expect(screen.getByRole('heading', { name: 'Доставка' })).toBeInTheDocument();
    expect(screen.getByText('Завтра')).toBeInTheDocument();
  });

  it('renders the sorting control', () => {
    render(<FilterPanel />);
    expect(screen.getByRole('combobox', { name: 'Сортировка' })).toBeInTheDocument();
  });
});

describe('catalog interactions', () => {
  it('updates the search field as the user types', async () => {
    const user = userEvent.setup();
    function SearchHarness() {
      const [query, setQuery] = useState('');
      return <FilterPanel query={query} onQueryChange={setQuery} />;
    }
    render(<SearchHarness />);
    const input = screen.getByRole('searchbox', { name: 'Поиск товаров' });
    await user.type(input, 'кофе');
    expect(input).toHaveValue('кофе');
  });

  it('selects a category when its filter is clicked', () => {
    const onCategoryChange = vi.fn();
    render(<FilterPanel categories={['Холодильники']} onCategoryChange={onCategoryChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Холодильники' }));
    expect(onCategoryChange).toHaveBeenCalledWith('Холодильники');
  });

  it('calls the favorite handler when a product is added to favorites', async () => {
    const user = userEvent.setup();
    const onToggleFavorite = vi.fn();
    render(<ProductCard product={products[0]} onToggleFavorite={onToggleFavorite} />, { wrapper: MemoryRouter });
    await user.click(screen.getByRole('button', { name: /добавить .* в избранное/i }));
    expect(onToggleFavorite).toHaveBeenCalledOnce();
  });
});
