import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Menubar = () => {
  const [active, setActive] = useState("home");
  const { quantities, token, setToken, setQuantities, setIsCartOpen } =
    useContext(StoreContext);
  const uniqueItemsInCart = Object.values(quantities).filter(
    (qty) => qty > 0
  ).length;
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setQuantities({});
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container px-3">
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img
            src={assets.logo}
            alt="Click Basket"
            height={40}
            className="me-2"
          />
          <span className="fw-800 fs-4 d-none d-sm-inline" style={{color: '#FC8019', letterSpacing: '-1px'}}>Click Basket</span>
        </Link>
        
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-4 align-items-center">
            <li className="nav-item">
              <Link
                className={`nav-link fw-bold ${active === "home" ? "active text-primary" : "text-dark"}`}
                to="/"
                onClick={() => setActive("home")}
              >
                <i className="bi bi-house-door me-1"></i> Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link fw-bold ${active === "explore" ? "active text-primary" : "text-dark"}`}
                to="/explore"
                onClick={() => setActive("explore")}
              >
                <i className="bi bi-compass me-1"></i> Search
              </Link>
            </li>
            <li className="nav-item">
                <a className="nav-link fw-bold text-dark" href="#" style={{cursor: 'pointer'}}>
                    <i className="bi bi-percent me-1"></i> Offers <span className="badge bg-danger rounded-pill x-small">NEW</span>
                </a>
            </li>
            <li className="nav-item">
              <div 
                className="nav-link fw-bold text-dark position-relative cursor-pointer" 
                onClick={() => setIsCartOpen(true)}
                style={{cursor: 'pointer'}}
              >
                <i className="bi bi-bag me-1 fs-5"></i> Cart
                {uniqueItemsInCart > 0 && (
                  <span className="position-absolute top-1 start-75 translate-middle badge rounded-pill bg-primary border border-white" style={{fontSize: '10px'}}>
                    {uniqueItemsInCart}
                  </span>
                )}
              </div>
            </li>
            
            <li className="nav-item ms-lg-2">
                {!token ? (
                <div className="d-flex gap-2">
                    <button
                        className="btn btn-outline-dark fw-bold px-4 rounded-3"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>
                    <button
                        className="btn swiggy-btn px-4"
                        onClick={() => navigate("/register")}
                    >
                        Sign Up
                    </button>
                </div>
                ) : (
                <div className="dropdown">
                    <div
                        className="d-flex align-items-center gap-2 cursor-pointer dropdown-toggle no-caret"
                        data-bs-toggle="dropdown"
                        style={{cursor: 'pointer'}}
                    >
                        <div className="bg-light rounded-circle p-2 border">
                            <i className="bi bi-person fs-5"></i>
                        </div>
                        <span className="fw-bold d-none d-md-inline">My Account</span>
                    </div>
                    <ul className="dropdown-menu dropdown-menu-end shadow border-0 p-2 mt-2">
                        <li>
                            <Link className="dropdown-item py-2 rounded d-flex align-items-center gap-3" to="/myorders">
                                <i className="bi bi-bag-check text-muted"></i> Orders
                            </Link>
                        </li>
                        <li>
                            <Link className="dropdown-item py-2 rounded d-flex align-items-center gap-3" to="#">
                                <i className="bi bi-person-gear text-muted"></i> Profile
                            </Link>
                        </li>
                        <li><hr className="dropdown-divider opacity-10" /></li>
                        <li>
                            <button className="dropdown-item py-2 rounded d-flex align-items-center gap-3 text-danger" onClick={logout}>
                                <i className="bi bi-box-arrow-right"></i> Logout
                            </button>
                        </li>
                    </ul>
                </div>
                )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Menubar;
