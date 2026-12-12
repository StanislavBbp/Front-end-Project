import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ProductCard } from '../components/card/ProductCard';
import { FilterPanel } from '../components/filter/FilterPanel';
import { Modal } from '../components/modal/Modal';
import { filterAndSortProducts } from '../utils/catalog';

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

describe('reusable components', () => {
  it('renders product information and favorite action', () => {
    render(<ProductCard product={products[0]} />);
    expect(screen.getByRole('heading', { name: products[0].title })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /добавить .* в избранное/i })).toBeInTheDocument();
  });

  it('renders modal content from props', () => {
    render(<Modal title="Доставка" description="Завтра" />);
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
    render(<ProductCard product={products[0]} onToggleFavorite={onToggleFavorite} />);
    await user.click(screen.getByRole('button', { name: /добавить .* в избранное/i }));
    expect(onToggleFavorite).toHaveBeenCalledOnce();
  });
});
import '@testing-library/jest-dom/vitest';
