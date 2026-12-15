export function filterAndSortProducts(products, { query = '', category = 'All categories', sortBy = 'popular' } = {}) {
  const normalizedQuery = query.trim().toLocaleLowerCase('en');
  const filtered = products.filter((product) => {
    const matchesQuery = `${product.title} ${product.brand}`.toLocaleLowerCase('en').includes(normalizedQuery);
    const matchesCategory = category === 'All categories' || product.category === category;
    return matchesQuery && matchesCategory;
  });

  return [...filtered].sort((first, second) => {
    if (sortBy === 'price-asc') return priceValue(first.price) - priceValue(second.price);
    if (sortBy === 'price-desc') return priceValue(second.price) - priceValue(first.price);
    if (sortBy === 'rating') return ratingValue(second.rating) - ratingValue(first.rating);
    if (sortBy === 'title') return first.title.localeCompare(second.title, 'en');
    if (sortBy === 'popular') return (second.reviews ?? 0) - (first.reviews ?? 0);
    return 0;
  });
}

function priceValue(price) {
  return Number(String(price).replace(/[^\d]/g, ''));
}

function ratingValue(rating) {
  if (!rating) return 0;
  return Number(String(rating).replace(',', '.'));
}
