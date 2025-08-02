const BASE_URL = "http://localhost:3007/api";

export const getBasket = async () => {
  const res = await fetch(`${BASE_URL}/basket`, {
    method: "GET",
    credentials: 'include',
    headers: { "Content-Type": "application/json" },
  });
  return await res.json();
};

export const addToBasket = async (product) => {
  const res = await fetch(`${BASE_URL}/basket`, {
    method: "POST",
    credentials: 'include',
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return await res.json();
};

export const countProductInBasket = async () => {
  const res = await fetch(`${BASE_URL}/basket_count`,{
    method: "GET",
    credentials: 'include',
    headers: { "Content-Type": "application/json" },
  });
  return await res.json();
}

export const basketTotal = async () => {
  const res = await fetch(`${BASE_URL}/basket_total`, {
    method: "GET",
    credentials: 'include',
    headers: { "Content-Type": "application/json" },
  });
  return await res.json();
}

export const removeFromBasket = async (id) => {
  return await fetch(`${BASE_URL}/basket/${id}`, { method: "DELETE" });
};

export const increaseQuantity = async (id) => {
  return await fetch(`${BASE_URL}/basket/increase/${id}`, { method: "PATCH" });
};

export const decreaseQuantity = async (id) => {
  return await fetch(`${BASE_URL}/basket/decrease/${id}`, { method: "PATCH" });
};

export const clearBasket = async () => {
  return await fetch(`${BASE_URL}/basket`, {
    method: "DELETE",
    credentials: 'include',
    headers: { "Content-Type": "application/json" },
  });
};
