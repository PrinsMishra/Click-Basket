import React, { useState, useEffect, useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { StoreContext } from '../../context/StoreContext';
import { fetchNearbyRestaurants } from '../../service/nearbyRestaurantService';
import './ExploreFood.css';

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";
const FOOD_API = `${API_BASE}/api/foods`;

const ExploreFood = () => {
  const [searchText, setSearchText] = useState('');
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [allFoods, setAllFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // 1. Fetch all foods
      const foodRes = await axios.get(FOOD_API);
      setAllFoods(foodRes.data || []);

      // 2. Fetch nearby restaurants (or all if no location set)
      const savedLoc = localStorage.getItem("userLocation");
      let restaurants = [];
      if (savedLoc) {
        const loc = JSON.parse(savedLoc);
        restaurants = await fetchNearbyRestaurants(loc.lat, loc.lng, 15);
      } else {
        const allRes = await axios.get(`${API_BASE}/api/restaurants`);
        restaurants = allRes.data || [];
      }
      setAllRestaurants(restaurants);
    } catch (err) {
      console.error("Error loading search data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Smart search: search by restaurant name OR food name
  const filteredRestaurants = useMemo(() => {
    if (!searchText.trim()) return allRestaurants;

    const query = searchText.toLowerCase().trim();

    // 1. Restaurants whose name matches the search
    const nameMatched = allRestaurants.filter(r =>
      r.name && r.name.toLowerCase().includes(query)
    );

    // 2. Restaurants whose cuisine matches
    const cuisineMatched = allRestaurants.filter(r =>
      r.cuisine && r.cuisine.toLowerCase().includes(query) &&
      !nameMatched.find(nr => nr.id === r.id)
    );

    // 3. Foods whose name or category matches the search
    const matchingFoods = allFoods.filter(f =>
      (f.name && f.name.toLowerCase().includes(query)) ||
      (f.category && f.category.toLowerCase().includes(query))
    );
    const foodRestaurantIds = [...new Set(matchingFoods.map(f => f.restaurantId))];
    const foodMatched = allRestaurants.filter(r =>
      foodRestaurantIds.includes(r.id) &&
      !nameMatched.find(nr => nr.id === r.id) &&
      !cuisineMatched.find(cr => cr.id === r.id)
    );

    // Combine all, name matches first
    const combined = [...nameMatched, ...cuisineMatched, ...foodMatched];

    // Enrich with matching food info
    return combined.map(r => ({
      ...r,
      matchingFoods: matchingFoods.filter(f => f.restaurantId === r.id),
    }));
  }, [searchText, allRestaurants, allFoods]);

  return (
    <div className="explore-search-page container py-4">
      {/* Search Bar */}
      <div className="search-bar-wrapper">
        <div className="search-bar">
          <i className="bi bi-search search-icon"></i>
          <input
            type="text"
            placeholder="Search for restaurants, food, or cuisines..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            autoFocus
          />
          {searchText && (
            <button className="clear-search" onClick={() => setSearchText('')}>
              <i className="bi bi-x-lg"></i>
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="search-shimmer-grid">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="search-shimmer-card"></div>
          ))}
        </div>
      ) : (
        <>
          <div className="search-results-header">
            <h3>
              {searchText.trim()
                ? `Results for "${searchText}"`
                : "All Restaurants Near You"
              }
            </h3>
            <span className="results-count">
              {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''} found
            </span>
          </div>

          {filteredRestaurants.length === 0 ? (
            <div className="search-empty">
              <i className="bi bi-emoji-frown search-empty-icon"></i>
              <h4>No restaurants found</h4>
              <p>Try searching with a different keyword like "Pizza", "Biryani", or a restaurant name.</p>
            </div>
          ) : (
            <div className="search-restaurant-grid">
              {filteredRestaurants.map((res) => (
                <div
                  key={res.id}
                  className="search-res-card"
                  onClick={() => navigate(`/restaurant/${res.id}`)}
                >
                  <div className="search-res-img">
                    <img
                      src={res.imageUrl || 'https://via.placeholder.com/800x600?text=Restaurant'}
                      alt={res.name}
                    />
                  </div>
                  <div className="search-res-info">
                    <h4 className="search-res-name">{res.name}</h4>
                    <div className="search-res-meta">
                      <span className="search-rating">
                        <i className="bi bi-star-fill"></i> {res.rating || '4.0'}
                      </span>
                      <span className="search-dot">•</span>
                      <span className="search-time">25-35 mins</span>
                    </div>
                    <p className="search-res-cuisine">{res.cuisine || 'Multi Cuisine'}</p>
                    <p className="search-res-area">{res.address?.split(',')[0] || res.city || 'Local Area'}</p>

                    {/* Show matching foods if searched by food */}
                    {res.matchingFoods && res.matchingFoods.length > 0 && searchText.trim() && (
                      <div className="search-food-pills">
                        {res.matchingFoods.slice(0, 3).map(f => (
                          <span key={f.id} className="search-food-pill">
                            {f.name} — ₹{f.price}
                          </span>
                        ))}
                        {res.matchingFoods.length > 3 && (
                          <span className="search-food-pill more">+{res.matchingFoods.length - 3} more</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ExploreFood;