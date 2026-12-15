import { useCallback, useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [requestNumber, setRequestNumber] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setStatus('loading');
      setError('');
      try {
        const result = await fetchProducts({ signal: controller.signal });
        if (!controller.signal.aborted) {
          setProducts(result);
          setStatus(result.length ? 'success' : 'empty');
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.message || 'Something went wrong while loading the catalog.');
          setStatus('error');
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [requestNumber]);

  const retry = useCallback(() => setRequestNumber((value) => value + 1), []);
  return { products, status, error, retry };
}
