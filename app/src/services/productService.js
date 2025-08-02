const BASE_URL = "http://localhost:3007/api";

export const getProducts = async () => {
    const res = await fetch(`${BASE_URL}/products`, {
        method: "GET",
        credentials: 'include',
        headers: { "Content-Type": "application/json" },
    });
    return await res.json();
};

export const getProduct = async (productId) => {
    const res = await fetch(`${BASE_URL}/products/${productId}`, {
        method: "GET",
        credentials: 'include',
        headers: { "Content-Type": "application/json" },
    });

    if(!res.ok) {
        return null;
    }
    return await res.json();
};