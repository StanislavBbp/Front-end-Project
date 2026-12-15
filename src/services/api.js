export async function fetchProducts({ signal } = {}) {
  const response = await fetch('/api/products', { signal });
  if (!response.ok) {
    throw new Error(`Could not load the catalog (HTTP ${response.status})`);
  }
  return response.json();
}

export async function fetchProductById(id, { signal } = {}) {
  const response = await fetch(`/api/products/${encodeURIComponent(id)}`, { signal });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Could not load the product (HTTP ${response.status})`);
  }
  return response.json();
}

export async function sendFeedback(message) {
  const response = await fetch('/api/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...message, createdAt: new Date().toISOString() }),
  });
  if (!response.ok) {
    throw new Error(`Could not send the message (HTTP ${response.status})`);
  }
  return response.json();
}
