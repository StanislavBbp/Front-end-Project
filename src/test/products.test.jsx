import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import db from '../../db.json';
import { ProductCard } from '../components/card/ProductCard';
import { FavoritesProvider } from '../context/FavoritesContext';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { filterAndSortProducts } from '../utils/catalog';
import { pluralizeReviews } from '../utils/format';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('product data', () => {
  it('stores rating, review count and specs for every product', () => {
    db.products.forEach((product) => {
      expect(product).toHaveProperty('reviews');
      expect(Array.isArray(product.specs)).toBe(true);
    });
    const toshiba = db.products.find(({ title }) => title.includes('GR-RB500WE'));
    expect(toshiba).toMatchObject({ rating: '4.9', reviews: 10 });
    expect(toshiba.specs).toContainEqual({ label: 'Total usable capacity, L', value: '388' });
  });

  it('pluralizes the review count in English', () => {
    expect(pluralizeReviews(0)).toBe('0 reviews');
    expect(pluralizeReviews(1)).toBe('1 review');
    expect(pluralizeReviews(82)).toBe('82 reviews');
  });

  it('sorts by popularity using the review count and puts unrated products last by rating', () => {
    const byPopularity = filterAndSortProducts(db.products, { sortBy: 'popular' });
    expect(byPopularity[0].title).toContain('MW3-EM20PE');
    const byRating = filterAndSortProducts(db.products, { sortBy: 'rating' });
    expect(byRating[0].rating).toBe('5');
    expect(byRating.at(-1).rating).toBeNull();
  });
});

describe('product UI', () => {
  it('shows rating with reviews on the card, or a note when there are no ratings', () => {
    const [toshiba] = db.products;
    const unrated = db.products.find(({ rating }) => !rating);
    render(<MemoryRouter><ProductCard product={toshiba} /><ProductCard product={unrated} /></MemoryRouter>);
    expect(screen.getByText('Rating 4.9 out of 5, 10 reviews')).toBeInTheDocument();
    expect(screen.getByText('No ratings yet')).toBeInTheDocument();
  });

  it('lists the specs on the product page', async () => {
    const [toshiba] = db.products;
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => toshiba }));
    render(
      <MemoryRouter initialEntries={['/catalog/1']}>
        <FavoritesProvider>
          <Routes><Route path="/catalog/:id" element={<ProductDetailsPage />} /></Routes>
        </FavoritesProvider>
      </MemoryRouter>,
    );
    const specs = await screen.findByRole('region', { name: 'Specifications' });
    expect(within(specs).getByText('Fridge defrost system')).toBeInTheDocument();
    expect(within(specs).getByText('No Frost')).toBeInTheDocument();
  });
});
