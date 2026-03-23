import axios from "axios";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/restaurants";

export const fetchNearbyRestaurants = async (lat, lng, radius = 15) => {
    const response = await axios.get(`${API_URL}/nearby`, {
        params: { lat, lng, radius }
    });
    return response.data;
};
