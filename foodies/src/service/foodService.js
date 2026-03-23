import axios from "axios";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/foods";

// Dummy image used when no uploaded image is available for a menu item
const DUMMY_IMAGE = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80";

export const fetchFoodList = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.log('Error fetching food list:', error);
        throw error;
    }    
}

export const fetchFoodDetails = async (id) => {
    try {
        const response = await axios.get(API_URL+"/"+id);
        return response.data;
    } catch (error) {
        console.log('Error fetching food details:', error);
        throw error;
    }
}

// Fetch all foods uploaded via admin panel for a restaurant
export const fetchFoodsByRestaurant = async (restaurantId) => {
    try {
        const response = await axios.get(`${API_URL}/restaurant/${restaurantId}`);
        return response.data; // array of { id, name, imageUrl, price, ... }
    } catch (error) {
        console.log('Error fetching foods by restaurant:', error);
        return [];
    }
}

/**
 * Given a menu item name (e.g., "Biryani") and the list of uploaded foods,
 * returns the uploaded image URL if found, otherwise returns a dummy image.
 * Matching is case-insensitive and partial.
 */
export const getMenuItemImage = (menuItemName, uploadedFoods) => {
    if (!uploadedFoods || uploadedFoods.length === 0) return DUMMY_IMAGE;
    const lower = menuItemName.toLowerCase();
    const match = uploadedFoods.find(f => f.name && f.name.toLowerCase().includes(lower));
    return match && match.imageUrl ? match.imageUrl : DUMMY_IMAGE;
}