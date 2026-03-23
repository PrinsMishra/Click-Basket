import axios from "axios";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/cart";

export const addToCart = async (foodId, token) => {
    try {
        await axios.post(
            API_URL+"/add",
            { foodId, quantity: 1 },
            { headers: { Authorization: `Bearer ${token}` } }
          );
    } catch (error) {
        console.error('Error while adding the cart data', error);
    }
}

export const removeQtyFromCart = async (foodId, token) => {
    try {
        await axios.delete(
            API_URL+"/remove",
            { 
               headers: { Authorization: `Bearer ${token}` },
               data: { foodId, quantity: 1 }
            }
          );
    } catch (error) {
        console.error('Error while removing qty from cart', error);
    }
}

export const getCartData = async (token) => {
    try {
        const response = await axios.get(API_URL, {
            headers: { Authorization: `Bearer ${token}` },
          });
          return response.data?.items || {};
    } catch (error) {
        console.error('Error while fetching the cart data', error);
        return {};
    }
}

export const clearCartItems = async (token, setQuantities) => {
    try {
        await axios.delete(API_URL+"/clear", {
            headers: { Authorization: `Bearer ${token}` },
        });
        setQuantities({});
    } catch (error) {
        console.error('Error while clearing the cart', error);
        throw error;
    }
}

