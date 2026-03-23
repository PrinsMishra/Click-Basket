import axios from "axios";
import restaurantService from "./restaurantService";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/orders";

const getHeaders = () => {
    const restaurant = restaurantService.getCurrentRestaurant();
    return {
        headers: {
            Authorization: `Bearer ${restaurant?.token}`
        }
    };
};

export const fetchAllOrders = async () => {
    try {
        const response = await axios.get(API_URL+"/all", getHeaders());
        return response.data;
    } catch (error) {
        console.error('Error occured while fetching the orders', error);
        throw error;
    }
}

export const fetchOrdersByRestaurant = async (restaurantId) => {
    try {
        const response = await axios.get(`${API_URL}/restaurant/${restaurantId}`, getHeaders());
        return response.data;
    } catch (error) {
        console.error('Error occured while fetching restaurant orders', error);
        throw error;
    }
}

export const updateOrderStatus = async (orderId, status) => {
    try {
        const response = await axios.patch(
            `${API_URL}/status/${orderId}?status=${status}`, 
            {}, 
            getHeaders()
        );
        return response.status === 200;
    } catch (error) {
        console.error('Error occured while updating the status', error);
        throw error;
    }
}