import React, { useState, useEffect } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import AddFood from './pages/AddFood/AddFood';
import ListFood from './pages/ListFood/ListFood';
import Orders from './pages/Orders/Orders';
import Sidebar from './components/Sidebar/Sidebar';
import Menubar from './components/Menubar/Menubar';
import Auth from './pages/Auth/Auth';
import restaurantService from './services/restaurantService';
import { ToastContainer } from 'react-toastify';
import Profile from './pages/Profile/Profile';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    const currentRest = restaurantService.getCurrentRestaurant();
    setRestaurant(currentRest);
  }, []);

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  }

  const handleLogout = () => {
    restaurantService.logout();
    setRestaurant(null);
  }

  if (!restaurant) {
    return (
      <div className='auth-view-wrapper'>
        <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="colored" />
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="*" element={<Navigate to="/auth" />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className="d-flex" id="wrapper">
      <Sidebar sidebarVisible={sidebarVisible} />
      <div id="page-content-wrapper">
        <Menubar toggleSidebar={toggleSidebar} onLogout={handleLogout} />
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" />
        <div className="container-fluid py-4 min-vh-100" style={{backgroundColor: '#F8F9FA'}}>
          <Routes>
            <Route path='/add' element={<AddFood restaurant={restaurant} />} />
            <Route path='/list' element={<ListFood restaurant={restaurant} />} />
            <Route path='/orders' element={<Orders restaurant={restaurant} />} />
            <Route path='/profile' element={<Profile restaurant={restaurant} />} />
            <Route path='/' element={<Orders restaurant={restaurant} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App;