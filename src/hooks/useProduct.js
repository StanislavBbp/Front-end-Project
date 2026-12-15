import { useCallback, useEffect, useState } from 'react';
import { fetchProductById } from '../services/api';

export function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [requestNumber, setRequestNumber] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setStatus('loading');
      setError('');
      try {
        const result = await fetchProductById(id, { signal: controller.signal });
        if (!controller.signal.aborted) {
          setProduct(result);
          setStatus(result ? 'success' : 'not-found');
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.message || 'Something went wrong while loading the product.');
          setStatus('error');
        }
      }
    }

    loadProduct();
    return () => controller.abort();
  }, [id, requestNumber]);

  const retry = useCallback(() => setRequestNumber((value) => value + 1), []);
  return { product, status, error, retry };
}
