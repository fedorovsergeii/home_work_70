const BASE_URL = "http://localhost:3007/api";

export const createUser = async (data) => {
    const res = await fetch(`${BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if(!res.ok){
        return null;
    }

    return await res.json();
};

export const loginUser = async (data) => {
    const res = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if(!res.ok){
        return null;
    }

    return await res.json();
};