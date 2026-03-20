import React, { useState, useEffect, useRef } from "react";
import "./LocationModal.css";

const SAVED_KEY = "savedAddresses";

const LocationModal = ({ onClose, onLocationSelect }) => {
    const [searching, setSearching] = useState(false);
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [error, setError] = useState("");
    const [savedAddresses, setSavedAddresses] = useState([]);
    const [showAll, setShowAll] = useState(false);
    const debounceRef = useRef(null);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
        setSavedAddresses(saved);
    }, []);

    const saveAddress = (loc) => {
        const saved = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
        // avoid duplicates
        const exists = saved.some(a => a.label === loc.label);
        if (!exists) {
            const updated = [loc, ...saved].slice(0, 5); // keep 5 max
            localStorage.setItem(SAVED_KEY, JSON.stringify(updated));
        }
    };

    // GPS detect
    const handleDetectLocation = () => {
        setSearching(true);
        setError("");
        if (!navigator.geolocation) {
            setError("Geolocation not supported by your browser.");
            setSearching(false);
            return;
        }
        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                const { latitude, longitude } = pos.coords;
                try {
                    const res = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
                    );
                    const data = await res.json();
                    const parts = data.display_name?.split(",") || [];
                    const label = parts.slice(0, 3).join(", ").trim() || "Current Location";
                    const loc = { lat: latitude, lng: longitude, label, type: "gps" };
                    saveAddress(loc);
                    onLocationSelect(loc);
                    onClose();
                } catch {
                    const loc = { lat: latitude, lng: longitude, label: "Current Location", type: "gps" };
                    onLocationSelect(loc);
                    onClose();
                } finally {
                    setSearching(false);
                }
            },
            () => {
                setError("Could not get location. Please allow location access.");
                setSearching(false);
            }
        );
    };

    // Search input — Google Maps-style autocomplete using Photon API
    const handleSearch = (e) => {
        const val = e.target.value;
        setQuery(val);
        if (val.length < 2) { setSuggestions([]); return; }

        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(async () => {
            try {
                // Photon is purpose-built for live autocomplete — works like Google Maps
                // India bounding box: lon_min, lat_min, lon_max, lat_max
                const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(val)}&lang=en&limit=7&bbox=68.1,8.4,97.4,37.6`;
                const res = await fetch(url);
                const data = await res.json();
                setSuggestions(data.features || []);
            } catch {
                setSuggestions([]);
            }
        }, 300);
    };

    const handleSelectSuggestion = (item) => {
        const p = item.properties;
        const coords = item.geometry.coordinates; // [lng, lat]
        const name = p.name || p.street || "";
        const city = p.city || p.town || p.village || "";
        const state = p.state || "";
        const label = [name, city, state].filter(Boolean).join(", ");
        const loc = {
            lat: coords[1],
            lng: coords[0],
            label,
            type: "search"
        };
        saveAddress(loc);
        onLocationSelect(loc);
        onClose();
    };

    const handleSelectSaved = (addr) => {
        onLocationSelect(addr);
        onClose();
    };

    const displayedSaved = showAll ? savedAddresses : savedAddresses.slice(0, 2);

    return (
        <div className="loc-overlay" onClick={onClose}>
            <div className="loc-panel" onClick={(e) => e.stopPropagation()}>

                {/* Close Button */}
                <button className="loc-close" onClick={onClose}>✕</button>

                {/* Search */}
                <div className="loc-search-wrap">
                    <i className="bi bi-search loc-search-icon"></i>
                    <input
                        type="text"
                        className="loc-search-input"
                        placeholder="Search for area, street name..."
                        value={query}
                        onChange={handleSearch}
                        autoFocus
                    />
                </div>

                {/* Suggestions */}
                {suggestions.length > 0 && (
                    <ul className="loc-suggestions">
                        {suggestions.map((s, idx) => {
                            const p = s.properties;
                            const name = p.name || p.street || "";
                            const city = p.city || p.town || p.village || "";
                            const state = p.state || "";
                            const sub = [city, state].filter(Boolean).join(", ");
                            return (
                                <li key={idx} onClick={() => handleSelectSuggestion(s)}>
                                    <i className="bi bi-geo-alt loc-sug-icon"></i>
                                    <div className="loc-sug-text">
                                        <strong>{name}</strong>
                                        <span>{sub}</span>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                )}

                <div className="loc-divider" />

                {/* GPS Row */}
                <div className="loc-gps-row" onClick={handleDetectLocation}>
                    <div className="loc-gps-icon">🎯</div>
                    <div className="loc-gps-text">
                        <div className="title">
                            {searching ? "Detecting location..." : "Get current location"}
                        </div>
                        <div className="sub">Using GPS</div>
                    </div>
                </div>

                {error && <div className="loc-error">{error}</div>}

                {/* Saved Addresses */}
                {savedAddresses.length > 0 && (
                    <>
                        <div className="loc-divider" />
                        <div className="loc-saved-label">Saved Addresses</div>

                        {displayedSaved.map((addr, i) => (
                            <div className="loc-saved-item" key={i} onClick={() => handleSelectSaved(addr)}>
                                <span className="loc-saved-ico">
                                    {i === 0 ? "🏠" : "📍"}
                                </span>
                                <div>
                                    <div className="loc-saved-name">
                                        {i === 0 ? "Home" : "Saved Location"}
                                    </div>
                                    <div className="loc-saved-addr">{addr.label}</div>
                                </div>
                            </div>
                        ))}

                        {savedAddresses.length > 2 && (
                            <button className="loc-view-more" onClick={() => setShowAll(!showAll)}>
                                {showAll ? "SHOW LESS" : "VIEW MORE"}
                            </button>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default LocationModal;
