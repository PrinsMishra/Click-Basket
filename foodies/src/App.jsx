import React, { useContext, useState } from "react";
import Menubar from "./components/Menubar/Menubar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Contact from "./pages/Contact/Contact";
import ExploreFood from "./pages/ExploreFood/ExploreFood";
import FoodDetails from "./pages/FoodDetails/FoodDetails";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import { ToastContainer } from "react-toastify";
import CartDrawer from "./components/CartDrawer/CartDrawer";
import MyOrders from "./pages/MyOrders/MyOrders";
import { StoreContext } from "./context/StoreContext";
import RestaurantMenu from "./pages/RestaurantMenu/RestaurantMenu";
import CategoryRestaurants from "./pages/CategoryRestaurants/CategoryRestaurants";

const App = () => {
  const { token } = useContext(StoreContext);
  const [userLocation, setUserLocation] = useState(null);
  return (
    <div>
      <Menubar onLocationChange={setUserLocation} />
      <CartDrawer />
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home userLocation={userLocation} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/explore" element={<ExploreFood />} />
        <Route path="/restaurant/:id" element={<RestaurantMenu />} />
        <Route path="/category/:category" element={<CategoryRestaurants />} />
        <Route path="/food/:id" element={<FoodDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={token ? <PlaceOrder /> : <Login />} />
        <Route path="/login" element={token ? <Home /> : <Login />} />
        <Route path="/register" element={token ? <Home /> : <Register />} />
        <Route path="/myorders" element={token ? <MyOrders /> : <Login />} />
      </Routes>
    </div>
  );
};

export default App;
