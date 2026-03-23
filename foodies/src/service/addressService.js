import axios from "axios";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/addresses";

/**
 * Fetch all saved addresses for the logged-in user
 */
export const fetchSavedAddresses = async (token) => {
  try {
    const response = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching saved addresses:", error);
    throw error;
  }
};

/**
 * Save a new address
 * @param {Object} addressData - { fullAddress, flatNumber, landmark, label, name, phoneNumber, latitude, longitude }
 */
export const saveNewAddress = async (addressData, token) => {
  try {
    const response = await axios.post(API_URL, addressData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error("Error saving address:", error);
    throw error;
  }
};

/**
 * Delete a saved address by ID
 */
export const deleteAddress = async (addressId, token) => {
  try {
    await axios.delete(`${API_URL}/${addressId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    console.error("Error deleting address:", error);
    throw error;
  }
};

/**
 * Update an existing address
 */
export const updateAddress = async (addressId, addressData, token) => {
  try {
    const response = await axios.put(`${API_URL}/${addressId}`, addressData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error("Error updating address:", error);
    throw error;
  }
};
