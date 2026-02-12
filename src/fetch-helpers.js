// part 1 explanation so basically fetch sends a request if response.ok is
// false it throws an error and than we convert our response to json and than
// return data, error and if anything breaks we catch it.
export const fetchData = (url) => {
  "https://dummyjson.com/products";
};

export const getProducts = () => {
  return fetch("https://dummyjson.com/products")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      return response.json();
    })
    .then((json) => {
      return { data: json.products, error: null };
    })
    .catch((error) => {
      return { data: null, error };
    });
};
/* what you have to do for part 2 fetch one product using its id
check the response.ok and return { data, error } */
export const getProductById = (id) => {
  return fetch(`https://dummyjson.com/products/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch product");
      }
      return response.json();
    })
    .then((json) => {
      return { data: json, error: null };
    })
    .catch((error) => {
      return { data: null, error };
    });
};

export const searchProducts = async (query) => {
  try {
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${query}`,
    );
    if (!response.ok) {
      throw new Error("Search Failed");
    }

    const json = await response.json();

    return { data: json.products, error: null };
  } catch (error) {
    return { data: null, error };
  }
};
