const products = [
  { id: 1, name: "Smartphone", category: "electronics", price: 500 },
  { id: 2, name: "Laptop", category: "electronics", price: 1200 },
  { id: 3, name: "T-shirt", category: "clothing", price: 20 },
  { id: 4, name: "Jeans", category: "clothing", price: 40 },
  { id: 5, name: "Headphones", category: "electronics", price: 100 },
];

const productList = document.getElementById("product-list");
const categoryFilter = document.getElementById("categoryFilter");
const sortOptions = document.getElementById("sortOptions");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutStatus = document.getElementById("checkoutStatus");

function renderProducts(filteredProducts) {
  productList.innerHTML = "";

  filteredProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p>Price: $${product.price}</p>
    `;
    productList.appendChild(card);
  });
}

function filterAndSortProducts() {
  let filtered = [...products];

  // Filtering
  const category = categoryFilter.value;
  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  // Sorting
  const sort = sortOptions.value;
  if (sort === "priceAsc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "priceDesc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

// Checkout logic
checkoutBtn.addEventListener("click", () => {
  checkoutStatus.textContent = "Processing your order...";
  setTimeout(() => {
    checkoutStatus.textContent = "✅ Order placed successfully!";
  }, 1500);
});

// Event listeners
categoryFilter.addEventListener("change", filterAndSortProducts);
sortOptions.addEventListener("change", filterAndSortProducts);

// Initial render
renderProducts(products);
