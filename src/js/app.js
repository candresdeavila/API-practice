import { getProducts, getCategories } from "./api.js";
import { renderProducts, fillCategories } from "./ui.js";
import { filterByName, filterByCategory } from "./filters.js";

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");

let allProducts = [];

async function init() {
  allProducts = await getProducts();
  const categories = await getCategories();

  fillCategories(categories, categorySelect);
  renderProducts(allProducts, productList);

  setupEvents();
}

function setupEvents() {
  searchInput.addEventListener("input", applyFilters);
  categorySelect.addEventListener("change", applyFilters);
}

function applyFilters() {
  const search = searchInput.value;
  const category = categorySelect.value;

  let filtered = filterByName(allProducts, search);
  filtered = filterByCategory(filtered, category);

  renderProducts(filtered, productList);
}

init();
