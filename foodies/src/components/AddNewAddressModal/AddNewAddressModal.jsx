import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "./AddNewAddressModal.css";

// Fix for default marker icon in leaflet
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom hook to handle map clicks and marker dragging
const LocationMarker = ({ position, setPosition, fetchAddress }) => {
  const markerRef = useRef(null);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      fetchAddress(e.latlng.lat, e.latlng.lng);
    },
  });

  const eventHandlers = {
    dragend() {
      const marker = markerRef.current;
      if (marker != null) {
        const latlng = marker.getLatLng();
        setPosition(latlng);
        fetchAddress(latlng.lat, latlng.lng);
      }
    },
  };

  return position === null ? null : (
    <Marker
      draggable={true}
      eventHandlers={eventHandlers}
      position={position}
      ref={markerRef}
    ></Marker>
  );
};

const AddNewAddressModal = ({ isOpen, onClose, onSave, initialLocation }) => {
  const [position, setPosition] = useState({ lat: 12.9716, lng: 77.5946 }); // Default Bangalore
  const [addressText, setAddressText] = useState("");
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [otherLabel, setOtherLabel] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    flatNumber: "",
    landmark: "",
    label: "Home",
  });
  const [isLoading, setIsLoading] = useState(false);

  // Reset "Other" state when modal closes/opens
  useEffect(() => {
    if (isOpen) {
      setShowOtherInput(false);
      setOtherLabel("");
      if (initialLocation && initialLocation.latitude && initialLocation.longitude) {
        setPosition({ lat: initialLocation.latitude, lng: initialLocation.longitude });
        setAddressText(initialLocation.fullAddress || "");
      }
    }
  }, [isOpen, initialLocation]);

  // Fetch address based on coordinates using Nominatim API
  const fetchAddress = async (lat, lng) => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
      );
      const data = await response.json();
      if (data && data.display_name) {
        setAddressText(data.display_name);
      }
    } catch (error) {
      console.error("Error fetching address:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      setIsLoading(true);
      navigator.geolocation.getCurrentPosition(
        (loc) => {
          const lat = loc.coords.latitude;
          const lng = loc.coords.longitude;
          setPosition({ lat, lng });
          fetchAddress(lat, lng);
        },
        (error) => {
          console.error("Error getting location", error);
          alert("Couldn't fetch location. Please allow location access.");
          setIsLoading(false);
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLabelChange = (label) => {
    if (label === "Other") {
      setShowOtherInput(true);
    } else {
      setShowOtherInput(false);
      setOtherLabel("");
    }
    setFormData((prev) => ({ ...prev, label }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!addressText) {
      alert("Please select a location on the map.");
      return;
    }
    
    // Use the custom label if "Other" is chosen
    const finalLabel = showOtherInput && otherLabel ? otherLabel : formData.label;
    
    const newAddress = {
      ...formData,
      label: finalLabel,
      fullAddress: addressText,
      latitude: position.lat,
      longitude: position.lng,
    };
    
    onSave(newAddress);
  };

  // The "active" class on the overlay handles the sliding animation
  return (
    <>
      <div 
        className={`address-drawer-backdrop ${isOpen ? "active" : ""}`} 
        onClick={onClose} 
      />
      <div className={`address-drawer ${isOpen ? "active" : ""}`}>
        <div className="address-drawer__content">
          <div className="address-drawer__header">
            <button className="drawer-close-btn" onClick={onClose}>✕</button>
            <h3>Save delivery address</h3>
          </div>

          <div className="address-drawer__scroll-area">
            {/* Map Section */}
            <div className="address-drawer__map-wrapper">
              <MapContainer
                center={position}
                zoom={15}
                style={{ height: "250px", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationMarker
                  position={position}
                  setPosition={setPosition}
                  fetchAddress={fetchAddress}
                />
              </MapContainer>
              <button 
                type="button" 
                className="gps-floating-btn"
                onClick={handleCurrentLocation}
              >
                📍 Use current location
              </button>
            </div>

            <form className="address-drawer__form" onSubmit={handleSubmit}>
              <div className="form-section-title">Address Details</div>
              
              <div className="address-display-box">
                <span className="address-label-small">SELECTED ADDRESS</span>
                <p className="address-text-preview">
                  {isLoading ? "Locating..." : addressText || "Select location on map"}
                </p>
              </div>

              <div className="drawer-input-group">
                <input
                  type="text"
                  name="flatNumber"
                  placeholder="Door / Flat No."
                  required
                  value={formData.flatNumber}
                  onChange={handleInputChange}
                />
              </div>

              <div className="drawer-input-group">
                <input
                  type="text"
                  name="landmark"
                  placeholder="Landmark (Optional)"
                  value={formData.landmark}
                  onChange={handleInputChange}
                />
              </div>

              <div className="drawer-input-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Recipient's Name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="drawer-input-group">
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="10-digit mobile number"
                  required
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                />
              </div>

              <div className="label-selection-container">
                <p className="label-help-text">SAVE AS</p>
                <div className="label-buttons-row">
                  <button
                    type="button"
                    className={`label-pill ${formData.label === "Home" ? "active" : ""}`}
                    onClick={() => handleLabelChange("Home")}
                  >
                    🏠 Home
                  </button>
                  <button
                    type="button"
                    className={`label-pill ${formData.label === "Work" ? "active" : ""}`}
                    onClick={() => handleLabelChange("Work")}
                  >
                    💼 Work
                  </button>
                  <button
                    type="button"
                    className={`label-pill ${showOtherInput || formData.label === "Other" ? "active" : ""}`}
                    onClick={() => handleLabelChange("Other")}
                  >
                    📍 Other
                  </button>
                </div>

                {showOtherInput && (
                  <div className="other-label-input-wrapper animate-fade-in">
                    <input
                      type="text"
                      placeholder="e.g. Dad's Home, Pet Shop"
                      autoFocus
                      value={otherLabel}
                      onChange={(e) => setOtherLabel(e.target.value)}
                    />
                    <button 
                      type="button" 
                      className="cancel-other-btn"
                      onClick={() => handleLabelChange("Home")}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <button type="submit" className="drawer-submit-btn">
                SAVE ADDRESS & PROCEED
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddNewAddressModal;
