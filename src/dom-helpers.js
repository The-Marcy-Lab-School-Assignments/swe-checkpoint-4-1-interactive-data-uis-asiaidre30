/* part 1 explanation so i made a list saved its id in the data set 
created image, title and price and attach everything and added to thr page*/
export const renderProducts = (products) => {
  const list = document.querySelector("#products-list");
  const count = document.querySelector("#product-count");

  list.innerHTML = "";
  count.textContent = products.length;

  products.forEach((product) => {
    const li = document.createElement("li");
    li.dataset.productId = product.id;

    const img = document.createElement("img");
    img.src = product.thumbnail;
    img.alt = product.title;

    const title = document.createElement("h3");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.textContent = `$${product.price}`;

    li.append(img, title, price);
    list.appendChild(li);
  });
};

export const renderProductDetails = (product) => {
  const section = document.querySelector("#product-details");

  section.classList.remove("hidden");

  document.querySelector("#product-title").textContent = product.title;
  document.querySelector("#product-thumbnail").src = product.thumbnail;
  document.querySelector("#product-thumbnail").alt = product.title;
  document.querySelector("#product-price").textContent = product.price;
  document.querySelector("#product-description").textContent =
    product.description;
  document.querySelector("#product-rating").textContent = product.rating;
};
