import React, { useEffect, useState, useMemo } from 'react';
import './NearbyRestaurants.css';
import { fetchNearbyRestaurants } from '../../service/nearbyRestaurantService';
import { useNavigate } from 'react-router-dom';

const NearbyRestaurants = ({ location }) => {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    
    // Filters
    const [filterVeg, setFilterVeg] = useState(false);
    const [minRating, setMinRating] = useState(0);
    const [sortBy, setSortBy] = useState('relevance'); // relevance, rating, time

    useEffect(() => {
        if (location?.lat && location?.lng) {
            loadRestaurants();
        }
    }, [location]);

    const loadRestaurants = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchNearbyRestaurants(location.lat, location.lng);
            setRestaurants(data);
        } catch (err) {
            setError('Failed to fetch nearby restaurants');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Top 4 Rated
    const topRestaurants = useMemo(() => {
        return [...restaurants]
            .sort((a, b) => (b.rating || 0) - (a.rating || 0))
            .slice(0, 4);
    }, [restaurants]);

    const filteredRestaurants = useMemo(() => {
        // Exclude the top 4 shown above
        const topIds = new Set(topRestaurants.map(r => r.id));
        let list = restaurants.filter(r => !topIds.has(r.id));

        // Veg Filter
        if (filterVeg) {
            list = list.filter(r => 
                (r.vegNonVeg && r.vegNonVeg.toLowerCase() === 'veg') || 
                (r.cuisine && r.cuisine.toLowerCase().includes('veg'))
            );
        }

        // Rating Filter
        if (minRating > 0) {
            list = list.filter(r => (r.rating || 0) >= minRating);
        }

        // Sorting
        if (sortBy === 'rating') {
            list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        }
        
        return list;
    }, [restaurants, topRestaurants, filterVeg, minRating, sortBy]);

    if (!location) return null;

    if (loading) {
        return (
            <div className="nearby-loading">
                <div className="shimmer-container">
                    {[1, 2, 3, 4].map(i => <div key={i} className="shimmer-card"></div>)}
                </div>
            </div>
        );
    }

    if (error) return <div className="nearby-error">{error}</div>;

    if (restaurants.length === 0 && !loading) {
        return (
            <div className="nearby-empty">
                <img src="https://res.cloudinary.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/Empty_location_unserviceable_p6mgi4" alt="No restaurants" />
                <h3>No restaurants found nearby</h3>
                <p>Try searching in a different area or adjusting your location.</p>
            </div>
        );
    }

    return (
        <div className="nearby-container">
            
            {/* --- TOP CHAINS SECTION --- */}
            {topRestaurants.length > 0 && (
                <section className="top-chains">
                    <div className="section-header">
                        <h2>Top restaurant chains in {location.label.split(',')[0]}</h2>
                    </div>
                    <div className="chains-grid">
                        {topRestaurants.map((res) => (
                            <div key={res.id} className="chain-card" onClick={() => navigate(`/restaurant/${res.id}`)} style={{cursor: 'pointer'}}>
                                <div className="img-wrapper">
                                    <img src={res.imageUrl || 'https://via.placeholder.com/800x600?text=No+Image+Available'} alt={res.name} />
                                    <div className="promo-overlay">60% OFF UPTO ₹120</div>
                                </div>
                                <div className="res-info">
                                    <h3 className="res-name">{res.name}</h3>
                                    <div className="res-meta">
                                        <span className="rating-pill">
                                            <i className="bi bi-star-fill"></i> {res.rating || '4.0'}
                                        </span>
                                        <span className="dot">•</span>
                                        <span className="time">25-30 mins</span>
                                    </div>
                                    <p className="res-cuisine">{res.cuisine || 'North Indian, Beverages'}</p>
                                    <p className="res-location">{res.city || 'Bangalore'}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <hr className="section-divider" />

            {/* --- ALL RESTAURANTS SECTION --- */}
            <section className="delivery-section">
                <div className="section-header">
                    <h2>Restaurants with online food delivery in {location.label.split(',')[0]}</h2>
                </div>

                {/* Filters Row */}
                <div className="filters-row">
                    <div className="filter-pill dropdown-filter" onClick={() => setSortBy(sortBy === 'relevance' ? 'rating' : 'relevance')}>
                        Sort By <i className="bi bi-chevron-down"></i>
                    </div>
                    <div className={`filter-pill ${filterVeg ? 'active' : ''}`} onClick={() => setFilterVeg(!filterVeg)}>
                        Veg
                    </div>
                    <div className={`filter-pill ${minRating === 4 ? 'active' : ''}`} onClick={() => setMinRating(minRating === 4 ? 0 : 4)}>
                        Ratings 4.0+
                    </div>
                    <div className="filter-pill">Pure Veg</div>
                    <div className="filter-pill">Offers</div>
                </div>

                <div className="delivery-grid">
                    {filteredRestaurants.map((res) => (
                        <div key={res.id} className="delivery-card" onClick={() => navigate(`/restaurant/${res.id}`)} style={{cursor: 'pointer'}}>
                            <div className="img-wrapper">
                                <img src={res.imageUrl || 'https://via.placeholder.com/800x600?text=No+Image+Available'} alt={res.name} />
                                <div className="promo-overlay">ITEMS AT ₹69</div>
                            </div>
                            <div className="res-info">
                                <h3 className="res-name">{res.name}</h3>
                                <div className="res-meta">
                                    <span className="rating-pill">
                                        <i className="bi bi-star-fill"></i> {res.rating || '4.0'}
                                    </span>
                                    <span className="dot">•</span>
                                    <span className="time">30-35 mins</span>
                                </div>
                                <p className="res-cuisine">{res.cuisine || 'Burgers, American'}</p>
                                <p className="res-location">{res.address?.split(',')[0] || 'Local Area'}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
                {filteredRestaurants.length === 0 && (
                    <div className="no-filter-results">
                        No restaurants match your filters.
                    </div>
                )}
            </section>
        </div>
    );
};

export default NearbyRestaurants;
