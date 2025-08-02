const BASE_URL = "http://localhost:3007/api";

export  const getCities = async () => {
    try {
        const response = await fetch(`${BASE_URL}/address`);
        const data = await response.json();
        if (data.success)
            return data.data ;

    } catch (error) {
        console.error("Failed to load cities", error);
    }
};

export const getAreas = async () => {
    try {
        const response = await fetch(`${BASE_URL}/areas`);
        const data = await response.json();
        if (data.success)
            return data.data;

    } catch (error) {
        console.error("Failed to load areas", error);
    }
};

export const getWarehouses = async (cityRef) => {
    try {
        const response = await fetch(`${BASE_URL}/branch?cityRef=${cityRef}`);
        const data = await response.json();
        if (data.success)
            return data.data;

    } catch (error) {
        console.error("Failed to load warehouses", error);
    }
    return [];
}

export const createOrder = async (orderData) => {
    try {
        const response = await fetch(`${BASE_URL}/order`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json',},
            body: JSON.stringify(orderData),
        });
        const data = await response.json();
        if (data.success) {
            return data;
        } else {
            return null;
        }
    } catch (error) {
        console.error("Failed to create order", error);
        throw error;
    }
};