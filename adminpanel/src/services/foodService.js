import axios from "axios";
import restaurantService from "./restaurantService";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/foods";

const getHeaders = (contentType = "application/json") => {
    const restaurant = restaurantService.getCurrentRestaurant();
    return {
        headers: {
            "Content-Type": contentType,
            Authorization: `Bearer ${restaurant?.token}`
        }
    };
};

export const addFood = async (foodData, image) => {
    const formData = new FormData();
    formData.append('food', JSON.stringify(foodData));
    formData.append('file', image); 

    try {
        await axios.post(API_URL, formData, getHeaders("multipart/form-data"));
    } catch (error) {
        console.log('Error', error);
        throw error;
    }
}

export const getFoodList = async () => {
    try {
        const response = await axios.get(API_URL, getHeaders());
        return response.data;
    } catch (error) {
        console.log('Error fetching food list', error);
        throw error;
    }
}

export const getFoodListByRestaurant = async (restaurantId) => {
    try {
        const response = await axios.get(`${API_URL}/restaurant/${restaurantId}`, getHeaders());
        return response.data;
    } catch (error) {
        console.log('Error fetching food list for restaurant', error);
        throw error;
    }
}

export const deleteFood = async (foodId) => {
    try {
        const response = await axios.delete(API_URL+"/"+foodId, getHeaders());
        return response.status === 204;
    } catch (error) {
        console.log('Error while deleting the food.', error);
        throw error;
    }
}