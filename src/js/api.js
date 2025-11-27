const API_URL = "https://dummyjson.com/products";

export async function getProducts() {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data.products;
}

export async function getCategories() {
  const res = await fetch(`${API_URL}/categories`);
  return res.json();
}
