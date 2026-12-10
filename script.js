const products = [
  {
    name: "تيشيرت أسود كلاسيك",
    price: "250 جنيه",
    image: "images/tshirt1.webp"
  },
  {
    name: "تيشيرت أبيض سادة",
    price: "230 جنيه",
    image: ""
  },
  {
    name: "تيشيرت أزرق كاجوال",
    price: "270 جنيه",
    image: ""
  },
  {
    name: "تيشيرت رياضي رمادي",
    price: "300 جنيه",
    image: ""
  }
];

const grid = document.getElementById("grid");

products.forEach(product => {
  const div = document.createElement("div");
  div.classList.add("product");
  if (!product.image) div.classList.add("no-image");
  div.innerHTML = `
    ${product.image ? `<img src="${product.image}" alt="${product.name}">` : ""}
    <h3>${product.name}</h3>
    <p>${product.price}</p>
    <a href="https://wa.me/201125278228" class="btn" target="_blank">ORDER NOW</a>
  `;
  grid.appendChild(div);
});
