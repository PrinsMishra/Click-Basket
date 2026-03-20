import React from 'react';
import restaurantService from '../../services/restaurantService';

const Menubar = ({ toggleSidebar, onLogout }) => {
  const restaurant = restaurantService.getCurrentRestaurant();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm">
        <div className="container-fluid">
            <button className="btn btn-outline-primary border-0" id="sidebarToggle" onClick={toggleSidebar}>
                <i className='bi bi-list fs-4'></i>
            </button>
            
            <div className="d-flex align-items-center ms-auto">
                {restaurant && (
                    <div className="dropdown me-3">
                        <button className="btn btn-light dropdown-toggle d-flex align-items-center" type="button" id="restaurantMenu" data-bs-toggle="dropdown" aria-expanded="false">
                            {restaurant.imageUrl && <img src={restaurant.imageUrl} alt="" className="rounded-circle me-2" height={30} width={30} style={{objectFit: 'cover'}} />}
                            <span className="fw-bold">{restaurant.name}</span>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end shadow border-0" aria-labelledby="restaurantMenu">
                            <li className="px-3 py-2 border-bottom">
                                <div className="small text-muted">Signed in as</div>
                                <div className="fw-bold text-truncate" style={{maxWidth: '150px'}}>{restaurant.email}</div>
                            </li>
                            <li><button className="dropdown-item py-2 text-danger" onClick={onLogout}><i className="bi bi-box-arrow-right me-2"></i> Logout</button></li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    </nav>
  )
}

export default Menubar;