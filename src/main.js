/* part 1 explanation when page loads call the API if error shows an error message
if success rendor products.*/

import { getProducts } from "./fetch-helpers.js";
import { renderProducts } from "./dom-helpers.js";

const errorMessage = document.querySelector("#error-message");
const productsList = document.querySelector("#products-list");
const searchForm = document.querySelector("#search-form");

getProducts().then(({ data, error }) => {
  if (error) {
    errorMessage.textContent = error.message;
  } else {
    renderProducts(data);
  }
});

import { getProductById } from "./fetch-helpers.js";
import { renderProductDetails } from "./dom-helpers.js";

productsList.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;

  errorMessage.textContent = "";

  const id = li.dataset.productId;

  getProductById(id).then(({ data, error }) => {
    if (error) {
      errorMessage.textContent = error.message;
    } else {
      renderProductDetails(data);
    }
  });
});

import { searchProducts } from "./fetch-helpers.js";
searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  errorMessage.textContent = "";

  const formData = new FormData(searchForm);
  const query = formData.get("query");

  const { data, error } = await searchProducts(query);

  if (error) {
    errorMessage.textContent = error.message;
  } else {
    renderProducts(data);
    searchForm.reset();
  }
});
