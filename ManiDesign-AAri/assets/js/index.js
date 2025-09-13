// Hamburger menu toggle

  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("menu");

  // Toggle menu on hamburger click
  hamburger.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent click from bubbling up
    menu.classList.toggle("active");
  });

  // Close menu if clicking outside
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
      menu.classList.remove("active");
    }
  });







// Example product data
// const products = [
//   { id: 1, name: "Bridal Blouse Design", price: 2500, img: "images/design1.jpg" },
//   { id: 2, name: "Saree Border Design", price: 1500, img: "images/design2.jpg" },
//   { id: 3, name: "Custom Couture Work", price: 3000, img: "images/design3.jpg" }
// ];

// Render products in shop.html
// const productList = document.getElementById("product-list");
// if (productList) {
//   products.forEach(p => {
//     const div = document.createElement("div");
//     div.classList.add("product");
//     div.innerHTML = `
//       <img src="${p.img}" alt="${p.name}">
//       <h3>${p.name}</h3>
//       <p>₹${p.price}</p>
//       <button onclick="addToCart(${p.id})">Add to Cart</button>
//     `;
//     productList.appendChild(div);
//   });
// }

// // Cart system
// let cart = JSON.parse(localStorage.getItem("cart")) || [];

// function addToCart(id) {
//   const product = products.find(p => p.id === id);
//   cart.push(product);
//   localStorage.setItem("cart", JSON.stringify(cart));
//   alert(product.name + " added to cart!");
// }
