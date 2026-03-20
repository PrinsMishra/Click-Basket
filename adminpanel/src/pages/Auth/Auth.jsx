import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import restaurantService from "../../services/restaurantService";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Unified form data for both
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    phoneNumber: "",
    description: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await restaurantService.login({
          email: formData.email,
          password: formData.password,
        });
        toast.success("Welcome back! Dashboard ready.");
        navigate("/orders");
        window.location.reload();
      } else {
        await restaurantService.register(formData);
        toast.success("Registration successful! Now login to manage.");
        setIsLogin(true); // Switch to login after signup
      }
    } catch (error) {
      toast.error(error.response?.data || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container p-3 p-md-5">
      <div className="auth-split-card d-flex animate-fade-in shadow-lg">
        {/* Left Side: Branding & Features (Based on SS) */}
        <div className="auth-left-panel d-none d-lg-flex bg-light p-5 border-end">
          <div className="mb-5">
            <img src={assets.logo} alt="Click Basket" height={50} width={50} className="mb-3 rounded shadow-sm border border-2 border-primary" />
            <h1 className="fw-900 display-4 mb-4 text-dark" style={{letterSpacing: '-2px'}}>Partner Platform</h1>
            <p className="lead text-muted mb-5">Scale your restaurant business with the Click Basket partner ecosystem.</p>
          </div>
          
          <div className="features-list">
            <div className="feature-tag">
              <i className="bi bi-check2"></i> Fully Customizable Menu
            </div>
            <div className="feature-tag">
              <i className="bi bi-check2"></i> Real-time Order Management
            </div>
            <div className="feature-tag">
              <i className="bi bi-check2"></i> Analytical Dashboard
            </div>
            <div className="feature-tag">
              <i className="bi bi-check2"></i> Automated Payments
            </div>
          </div>

          <div className="mt-auto d-flex align-items-center gap-3 pt-5">
             <div className="bg-white p-3 rounded-circle shadow-sm">
                 <i className="bi bi-rocket-takeoff-fill text-primary fs-3"></i>
             </div>
             <div>
                 <h6 className="mb-0 fw-bold">Free Onboarding</h6>
                 <p className="small text-muted mb-0">Join 500+ restaurants today.</p>
             </div>
          </div>
        </div>

        {/* Right Side: Form Content */}
        <div className="auth-right-panel p-4 p-md-5 d-flex flex-column justify-content-center">
          <div className="mb-4 text-center text-lg-start">
            <h2 className="fw-800 display-6" style={{color: '#282C3F'}}>
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-muted">
              {isLogin 
                ? "Login with your restaurant credentials" 
                : "Enter your restaurant details to get started"}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              {!isLogin && (
                <div className="col-12">
                  <label className="form-label mb-1">Restaurant Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="e.g. Royal Spice Biryani"
                    onChange={handleChange}
                    required
                  />
                </div>
              )}
              
              <div className="col-md-12">
                <label className="form-label mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="owner@restaurant.com"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-12">
                <label className="form-label mb-1">Secure Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="••••••••"
                  onChange={handleChange}
                  required
                />
              </div>

              {!isLogin && (
                <>
                  <div className="col-12">
                    <label className="form-label mb-1">Full Address</label>
                    <input
                      type="text"
                      name="address"
                      className="form-control"
                      placeholder="123, Food Street, Main Square"
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-12">
                    <label className="form-label mb-1">Phone Number</label>
                    <input
                      type="text"
                      name="phoneNumber"
                      className="form-control"
                      placeholder="+91 9876543210"
                      onChange={handleChange}
                      required
                    />
                  </div>
                </>
              )}
              
              <div className="col-12 mt-4">
                <button
                  type="submit"
                  className="btn btn-primary w-100 py-3 shadow-sm d-flex align-items-center justify-content-center gap-2 mb-3"
                  disabled={loading}
                >
                  {loading ? <span className="spinner-border spinner-border-sm"></span> : (isLogin ? <i className="bi bi-box-arrow-in-right"></i> : <i className="bi bi-person-plus-fill"></i>)}
                  {loading ? "Please wait..." : (isLogin ? "Login to Dashboard" : "Register Restaurant")}
                </button>
                
                <div className="text-center mt-3">
                  <p className="text-muted small">
                    {isLogin ? "New to the platform?" : "Already a partner?"}
                    <span
                      className="text-primary fw-bold ms-2 cursor-pointer text-decoration-underline"
                      onClick={() => setIsLogin(!isLogin)}
                    >
                      {isLogin ? "Sign up here" : "Login here"}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </form>
          
          <div className="text-center mt-5 pt-3 border-top small text-muted">
              By continuing, you agree to Click Basket's 
              <span className="text-dark fw-bold cursor-pointer ms-1">Terms of Service</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
