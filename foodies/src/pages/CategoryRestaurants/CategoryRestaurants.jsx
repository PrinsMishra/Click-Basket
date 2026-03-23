import React, { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { fetchNearbyRestaurants } from "../../service/nearbyRestaurantService";
import "./CategoryRestaurants.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";
const FOOD_API = `${API_BASE}/api/foods`;

const CategoryRestaurants = () => {
  const { category } = useParams();
  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCategoryRestaurants();
  }, [category]);

  const loadCategoryRestaurants = async () => {
    setLoading(true);
    setError(null);
    try {
      // Step 1: Fetch all food items
      const foodRes = await axios.get(FOOD_API);
      const allFoods = foodRes.data;

      // Step 2: Filter by category (case-insensitive)
      const categoryFoods = allFoods.filter(
        (f) => f.category && f.category.toLowerCase() === category.toLowerCase()
      );

      // Step 3: Get unique restaurant IDs that have this food
      const restaurantIds = [...new Set(categoryFoods.map((f) => f.restaurantId))];

      if (restaurantIds.length === 0) {
        setRestaurants([]);
        setLoading(false);
        return;
      }

      // Step 4: Fetch nearby restaurants
      const savedLoc = localStorage.getItem("userLocation");
      let nearbyList = [];

      if (savedLoc) {
        const loc = JSON.parse(savedLoc);
        nearbyList = await fetchNearbyRestaurants(loc.lat, loc.lng, 15);
      } else {
        // No location set: fetch all restaurants from the API
        const allRes = await axios.get(`${API_BASE}/api/restaurants`);
        nearbyList = allRes.data;
      }

      // Step 5: Filter nearby restaurants to only those that have this food category
      const filtered = nearbyList.filter((r) => restaurantIds.includes(r.id));

      // Step 6: Attach matching food items to each restaurant for display
      const enriched = filtered.map((r) => ({
        ...r,
        matchingFoods: categoryFoods.filter((f) => f.restaurantId === r.id),
      }));

      setRestaurants(enriched);
    } catch (err) {
      console.error("Error loading category restaurants:", err);
      setError("Failed to load restaurants for this category.");
    } finally {
      setLoading(false);
    }
  };

  const displayCategory = category.charAt(0).toUpperCase() + category.slice(1);

  if (loading) {
    return (
      <div className="category-page container py-4">
        <h2 className="category-page-title">
          Best {displayCategory} Restaurants Near You
        </h2>
        <div className="shimmer-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="shimmer-card-cat"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="category-page container py-4">
        <div className="category-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="category-page container py-4">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <i className="bi bi-arrow-left"></i> Back
      </button>

      <h2 className="category-page-title">
        🍽️ Best {displayCategory} Restaurants Near You
      </h2>
      <p className="category-page-subtitle">
        {restaurants.length} restaurant{restaurants.length !== 1 ? "s" : ""}{" "}
        serving {displayCategory} near your location
      </p>

      {restaurants.length === 0 ? (
        <div className="category-empty">
          <img
            src="https://cdn-icons-png.flaticon.com/512/7486/7486831.png"
            alt="No results"
            width={120}
          />
          <h4>No restaurants found</h4>
          <p>
            We couldn't find any nearby restaurants serving {displayCategory}.
            Try a different category!
          </p>
          <button className="go-home-btn" onClick={() => navigate("/")}>
            Go to Home
          </button>
        </div>
      ) : (
        <div className="category-restaurant-grid">
          {restaurants.map((res) => (
            <div
              key={res.id}
              className="cat-res-card"
              onClick={() => navigate(`/restaurant/${res.id}`)}
            >
              <div className="cat-res-img-wrapper">
                <img
                  src={
                    res.imageUrl ||
                    "https://via.placeholder.com/800x600?text=Restaurant"
                  }
                  alt={res.name}
                />
                <div className="cat-res-badge">
                  {res.matchingFoods?.length || 0} {displayCategory} item
                  {(res.matchingFoods?.length || 0) !== 1 ? "s" : ""}
                </div>
              </div>
              <div className="cat-res-info">
                <h3 className="cat-res-name">{res.name}</h3>
                <div className="cat-res-meta">
                  <span className="cat-rating">
                    <i className="bi bi-star-fill"></i> {res.rating || "4.0"}
                  </span>
                  <span className="cat-dot">•</span>
                  <span className="cat-time">25-35 mins</span>
                </div>
                <p className="cat-res-cuisine">
                  {res.cuisine || "Multi Cuisine"}
                </p>
                <p className="cat-res-area">
                  {res.address?.split(",")[0] || res.city || "Local Area"}
                </p>

                {/* Show matching food items */}
                {res.matchingFoods && res.matchingFoods.length > 0 && (
                  <div className="cat-food-pills">
                    {res.matchingFoods.slice(0, 3).map((f) => (
                      <span key={f.id} className="food-pill">
                        {f.name} - ₹{f.price}
                      </span>
                    ))}
                    {res.matchingFoods.length > 3 && (
                      <span className="food-pill more-pill">
                        +{res.matchingFoods.length - 3} more
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryRestaurants;
