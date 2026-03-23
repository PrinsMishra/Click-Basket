import axios from 'axios';

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/restaurants";

const register = async (restaurantData) => {
    const response = await axios.post(`${API_URL}/register`, restaurantData);
    if (response.data) {
        localStorage.setItem('restaurant', JSON.stringify(response.data));
    }
    return response.data;
};

const login = async (credentials) => {
    const response = await axios.post(`${API_URL}/login`, credentials);
    if (response.data) {
        localStorage.setItem('restaurant', JSON.stringify(response.data));
    }
    return response.data;
};

const logout = () => {
    localStorage.removeItem('restaurant');
};

const getCurrentRestaurant = () => {
    return JSON.parse(localStorage.getItem('restaurant'));
};

const restaurantService = {
    register,
    login,
    logout,
    getCurrentRestaurant
};

export default restaurantService;
