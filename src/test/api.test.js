import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchProductById, fetchProducts, sendFeedback } from '../services/api';

afterEach(() => vi.unstubAllGlobals());

describe('REST API service', () => {
  it('returns an empty array from an empty products response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [] }));
    await expect(fetchProducts()).resolves.toEqual([]);
  });

  it('maps a missing product response to null', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    await expect(fetchProductById('404')).resolves.toBeNull();
  });

  it('surfaces server failures while loading a product', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    await expect(fetchProductById('1')).rejects.toThrow('HTTP 503');
  });

  it('posts feedback to the mock API', async () => {
    const mockFetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: 5 }) });
    vi.stubGlobal('fetch', mockFetch);
    await expect(sendFeedback({ name: 'Anya', email: 'anya@example.com' })).resolves.toEqual({ id: 5 });
    expect(mockFetch).toHaveBeenCalledWith('/api/feedback', expect.objectContaining({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }));
    expect(JSON.parse(mockFetch.mock.calls[0][1].body)).toMatchObject({ name: 'Anya', email: 'anya@example.com' });
  });

  it('surfaces a failed feedback submission', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(sendFeedback({ name: 'Anya' })).rejects.toThrow('HTTP 500');
  });
});
