import React from 'react';
import { NavLink } from 'react-router-dom';
import { assets } from '../../assets/assets';

const Sidebar = ({ sidebarVisible }) => {
  if (!sidebarVisible) return null;

  return (
    <div className="sidebar-container" id="sidebar-wrapper">
        <div className="sidebar-heading text-center py-4">
            <div className='d-flex align-items-center justify-content-center gap-2'>
                <img src={assets.logo} alt="Click Basket Admin" height={40} width={40} className='rounded shadow-sm' />
                <span className='fw-bold fs-5' style={{color: '#FC8019'}}>Admin</span>
            </div>
        </div>
        <div className="list-group list-group-flush mt-3 px-2">
            <NavLink 
                className={({isActive}) => `list-group-item list-group-item-action ${isActive ? 'active' : ''} rounded-pill mb-2`} 
                to="/orders"
            >
                <i className='bi bi-speedometer2 fs-5'></i> Dashboard
            </NavLink>
            <NavLink 
                className={({isActive}) => `list-group-item list-group-item-action ${isActive ? 'active' : ''} rounded-pill mb-2`} 
                to="/add"
            >
                <i className='bi bi-plus-circle fs-5'></i> Add Item
            </NavLink>
            <NavLink 
                className={({isActive}) => `list-group-item list-group-item-action ${isActive ? 'active' : ''} rounded-pill mb-2`} 
                to="/list"
            >
                <i className='bi bi-grid-3x3-gap fs-5'></i> Manage Menu
            </NavLink>
            <NavLink 
                className={({isActive}) => `list-group-item list-group-item-action ${isActive ? 'active' : ''} rounded-pill mb-2`} 
                to="/profile"
            >
                <i className='bi bi-person-circle fs-5'></i> Profile
            </NavLink>
            <div className="mt-auto px-4 py-4 text-white-50 small text-center">
                &copy; 2026 Click Basket
            </div>
        </div>
    </div>
  )
}

export default Sidebar;