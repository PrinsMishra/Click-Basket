import React, { useContext, useState, useEffect } from "react";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import LocationModal from "../LocationModal/LocationModal";
import "./Menubar.css";

const Menubar = ({ onLocationChange }) => {
  const [active, setActive] = useState("home");
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationLabel, setLocationLabel] = useState(null);

  const { quantities, token, setToken, setQuantities, setIsCartOpen } = useContext(StoreContext);
  const uniqueItemsInCart = Object.values(quantities).filter((qty) => qty > 0).length;
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("userLocation");
    if (saved) {
      const loc = JSON.parse(saved);
      setLocationLabel(loc.label);
      if (onLocationChange) onLocationChange(loc);
    }
  }, []);

  const handleLocationSelect = (loc) => {
    localStorage.setItem("userLocation", JSON.stringify(loc));
    setLocationLabel(loc.label);
    if (onLocationChange) onLocationChange(loc);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    setToken("");
    setQuantities({});
    navigate("/");
  };

  const userName = localStorage.getItem("userName");

  // Truncate label for display
  const shortLabel = locationLabel
    ? locationLabel.length > 28 ? locationLabel.substring(0, 28) + "..." : locationLabel
    : "Select Location";

  return (
    <>
      <nav className="cb-navbar">
        <div className="cb-navbar-inner">

          {/* LEFT: Logo + Location */}
          <div className="cb-navbar-left">
            <Link to="/" className="cb-logo-link">
              <img src={assets.logo} alt="Click Basket" height={42} />
            </Link>

            {/* Swiggy-style location selector */}
            <button
              className="cb-loc-btn"
              onClick={() => setShowLocationModal(true)}
              title={locationLabel || "Select Location"}
            >
              <span className="cb-loc-type d-none d-sm-inline">
                {locationLabel ? "Other" : "Location"}
              </span>
              <span className="cb-loc-address">{shortLabel}</span>
              <i className="bi bi-chevron-down cb-loc-chevron ps-1"></i>
            </button>
          </div>

          {/* RIGHT: Nav links */}
          <div className="cb-navbar-right">
            <Link className={`cb-nav-link ${active === "explore" ? "active" : ""}`} to="/explore" onClick={() => setActive("explore")}>
              <i className="bi bi-search"></i> <span className="d-none d-md-inline-block d-xs-inline">Search</span>
            </Link>

            <div className="cb-nav-link" style={{cursor: 'pointer', position: 'relative'}} onClick={() => { import('react-toastify').then(m => m.toast.info('🎉 No offers available right now. Check back later!', { position: 'top-center', autoClose: 2000 })) }}>
              <i className="bi bi-percent"></i> <span className="d-none d-md-inline-block d-xs-inline">Offers</span>
              <span className="cb-badge d-none d-md-inline-block">NEW</span>
            </div>

            <div className="cb-nav-link cb-cart-btn" onClick={() => setIsCartOpen(true)}>
              <i className="bi bi-bag"></i> <span className="d-none d-md-inline-block d-xs-inline">Cart</span>
              {uniqueItemsInCart > 0 && (
                <span className="cb-cart-count">{uniqueItemsInCart}</span>
              )}
            </div>

            {!token ? (
              <div className="cb-auth-btns">
                <button className="cb-btn-outline d-none d-md-inline" onClick={() => navigate("/login")}>Login</button>
                <button className="cb-btn-fill px-3 py-1 text-nowrap" style={{fontSize: '13px'}} onClick={() => navigate("/register")}>Sign Up</button>
              </div>
            ) : (
              <div className="dropdown">
                <div className="cb-nav-link cb-account" data-bs-toggle="dropdown" style={{ cursor: 'pointer' }}>
                  <i className="bi bi-person-circle me-1 fs-5"></i>
                  <span className="d-none d-md-inline">{userName || 'Account'}</span>
                  <i className="bi bi-chevron-down ms-1" style={{ fontSize: '10px' }}></i>
                </div>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 p-2 mt-2">
                  <li><Link className="dropdown-item py-2 rounded d-flex align-items-center gap-3" to="/myorders"><i className="bi bi-bag-check text-muted"></i> Orders</Link></li>
                  <li><Link className="dropdown-item py-2 rounded d-flex align-items-center gap-3" to="#"><i className="bi bi-person-gear text-muted"></i> Profile</Link></li>
                  <li><hr className="dropdown-divider opacity-10" /></li>
                  <li><button className="dropdown-item py-2 rounded d-flex align-items-center gap-3 text-danger" onClick={logout}><i className="bi bi-box-arrow-right"></i> Logout</button></li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </nav>

      {showLocationModal && (
        <LocationModal
          onClose={() => setShowLocationModal(false)}
          onLocationSelect={handleLocationSelect}
        />
      )}
    </>
  );
};

export default Menubar;
