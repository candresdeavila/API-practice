export function filterByName(products, searchText) {
  return products.filter(p =>
    p.title.toLowerCase().includes(searchText.toLowerCase())
  );
}

export function filterByCategory(products, category) {
  if (!category) return products;
  return products.filter(p => p.category === category);
}
