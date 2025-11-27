import { productCard } from "./productCard.js";

export function renderProducts(products, container) {
  container.innerHTML = products.map(productCard).join("");
}

export function fillCategories(categories, select) {
  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat.slug;      // valor de la categoría
    option.textContent = cat.name; // lo que se muestra en pantalla
    select.appendChild(option);
  });
}

