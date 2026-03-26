import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import { fetchFoodsByRestaurant } from '../../service/foodService';
import FoodItem from '../../components/FoodItem/FoodItem';
import './RestaurantMenu.css';

const RestaurantMenu = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [restaurant, setRestaurant] = useState(null);
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDetails = async () => {
            setLoading(true);
            try {
                // Fetch restaurant details
                const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";
                const resResponse = await fetch(`${API_URL}/api/restaurants/${id}`);
                const resData = await resResponse.json();
                setRestaurant(resData);

                // Fetch foods for this restaurant and patch with name for consistency
                const foodData = await fetchFoodsByRestaurant(id);
                const patchedFoods = foodData.map(f => ({
                  ...f,
                  restaurantName: resData.name 
                }));
                setFoods(patchedFoods);
            } catch (error) {
                console.error("Error loading restaurant menu:", error);
            } finally {
                setLoading(false);
            }
        };
        loadDetails();
    }, [id]);

    if (loading) return <div className="menu-loading">Loading delicious menu...</div>;
    if (!restaurant) return <div className="menu-error">Restaurant not found.</div>;

    return (
        <div className="restaurant-menu-container">
            {/* Header Section */}
            <div className="menu-header d-flex align-items-center gap-4">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <i className="bi bi-arrow-left"></i>
                </button>
                <div className="res-img-header">
                    <img 
                        src={restaurant.imageUrl || 'https://via.placeholder.com/800x400?text=Restaurant+Image'} 
                        alt={restaurant.name} 
                        className="rounded-4 shadow-sm"
                        style={{width: '240px', height: '160px', objectFit: 'cover'}}
                    />
                </div>
                <div className="res-info-main">
                    <h1 className="res-name mb-1">{restaurant.name}</h1>
                    <p className="res-cuisine text-muted mb-2">{restaurant.cuisine || 'North Indian, Beverages'}</p>
                    <p className="res-loc text-secondary mb-3"><i className="bi bi-geo-alt me-1"></i> {restaurant.address || 'Bangalore'}</p>
                    <div className="res-rating-info d-flex align-items-center gap-3">
                        <span className="rating py-1 px-2 rounded bg-success text-white small"><i className="bi bi-star-fill small"></i> {restaurant.rating || '4.0'}</span>
                        <span className="dot">•</span>
                        <span className="time fw-bold small text-dark">25-30 MINS</span>
                        <span className="dot">•</span>
                        <span className="price fw-bold small text-dark">₹400 for two</span>
                    </div>
                </div>
            </div>

            <hr className="menu-divider" />

            {/* Menu Sections */}
            <div className="menu-content container">
                <div className="d-flex align-items-center gap-2 mb-4">
                     <div className="veg-only-toggle">
                         <i className="bi bi-circle-fill text-success" style={{fontSize: '10px'}}></i> Veg Only
                     </div>
                </div>

                <h2 className="section-title">Recommended ({foods.length})</h2>
                
                <div className="row g-4 mt-2">
                    {foods.length > 0 ? (
                        foods.map((food) => (
                            <FoodItem 
                                key={food.id}
                                id={food.id}
                                name={food.name}
                                description={food.description}
                                price={food.price}
                                imageUrl={food.imageUrl}
                                restaurantName={restaurant.name}
                            />
                        ))
                    ) : (
                        <div className="no-items text-center py-5">
                            <i className="bi bi-egg-fried fs-1 opacity-25"></i>
                            <h4 className="mt-3">No items found for this restaurant yet.</h4>
                            <p className="text-muted">The items added in the admin panel will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RestaurantMenu;
