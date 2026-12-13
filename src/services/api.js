export async function fetchProducts({ signal } = {}) {
  const response = await fetch('/api/products', { signal });
  if (!response.ok) {
    throw new Error(`Не удалось загрузить каталог (HTTP ${response.status})`);
  }
  return response.json();
}
