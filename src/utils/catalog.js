export function filterAndSortProducts(products, { query = '', category = 'Все категории', sortBy = 'popular' } = {}) {
  const normalizedQuery = query.trim().toLocaleLowerCase('ru');
  const filtered = products.filter((product) => {
    const matchesQuery = `${product.title} ${product.brand}`.toLocaleLowerCase('ru').includes(normalizedQuery);
    const matchesCategory = category === 'Все категории' || product.category === category;
    return matchesQuery && matchesCategory;
  });

  return [...filtered].sort((first, second) => {
    if (sortBy === 'price-asc') return priceValue(first.price) - priceValue(second.price);
    if (sortBy === 'price-desc') return priceValue(second.price) - priceValue(first.price);
    if (sortBy === 'rating') return ratingValue(second.rating) - ratingValue(first.rating);
    if (sortBy === 'title') return first.title.localeCompare(second.title, 'ru');
    return 0;
  });
}

function priceValue(price) {
  return Number(String(price).replace(/[^\d]/g, ''));
}

function ratingValue(rating) {
  return Number(String(rating).replace(',', '.'));
}
