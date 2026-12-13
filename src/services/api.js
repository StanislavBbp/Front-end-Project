export async function fetchProducts({ signal } = {}) {
  const response = await fetch('/api/products', { signal });
  if (!response.ok) {
    throw new Error(`Не удалось загрузить каталог (HTTP ${response.status})`);
  }
  return response.json();
}

export async function fetchProductById(id, { signal } = {}) {
  const response = await fetch(`/api/products/${encodeURIComponent(id)}`, { signal });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Не удалось загрузить товар (HTTP ${response.status})`);
  }
  return response.json();
}
