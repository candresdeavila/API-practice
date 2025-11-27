export function productCard(product) {
  return `
    <div class="bg-white rounded-xl shadow p-4 flex flex-col 
                hover:shadow-lg transition-shadow">

      <img src="${product.thumbnail}" 
           class="h-40 w-full object-cover rounded" />

      <h3 class="font-semibold mt-2 text-sm sm:text-base">${product.title}</h3>
      <p class="text-xs text-gray-600">${product.category}</p>

      <p class="font-bold mt-2 text-lg">$${product.price}</p>
    </div>
  `;
}
