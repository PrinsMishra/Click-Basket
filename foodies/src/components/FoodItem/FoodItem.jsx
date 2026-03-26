import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ name, description, id, imageUrl, price, restaurantName }) => {
  const { increaseQty, decreaseQty, quantities } = useContext(StoreContext);

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-5 px-3">
      <div className="card food-card border-0">
        <div className="position-relative">
            <Link to={`/food/${id}`}>
            <img
                src={imageUrl || 'https://via.placeholder.com/400x400?text=Food+Item'}
                className="card-img-top rounded-4 shadow-sm"
                alt={name}
                style={{ height: "200px", width: "100%", objectFit: "cover" }}
            />
            </Link>
            {/* Swiggy-style Add button on top of image */}
            <div className="position-absolute bottom-0 start-50 translate-middle-x mb-n3">
                {quantities[id] > 0 ? (
                    <div className="d-flex align-items-center bg-white shadow-sm border rounded-pill px-2 py-1 gap-3">
                        <button className="btn btn-link text-success p-1 border-0" onClick={() => decreaseQty(id)}>
                             <i className="bi bi-dash fw-bold fs-5"></i>
                        </button>
                        <span className="fw-bold text-success">{quantities[id]}</span>
                        <button className="btn btn-link text-success p-1 border-0" onClick={() => increaseQty(id, restaurantName)}>
                             <i className="bi bi-plus fw-bold fs-5"></i>
                        </button>
                    </div>
                ) : (
                    <button 
                        className="btn btn-white bg-white text-success fw-bold px-4 py-2 shadow-sm border rounded-3"
                        onClick={() => increaseQty(id, restaurantName)}
                        style={{minWidth: '100px'}}
                    >
                        ADD
                    </button>
                )}
            </div>
        </div>
        
        <div className="card-body pt-4">
          <div className="d-flex justify-content-between align-items-start mb-1">
              <h5 className="card-title text-truncate m-0 pe-2" style={{maxWidth: '80%'}}>{name}</h5>
              <div className="small bg-light px-2 rounded border">
                  <i className="bi bi-star-fill text-success small me-1"></i>
                  <span className="fw-bold">4.2</span>
              </div>
          </div>
          <p className="small text-muted mb-2 text-truncate-2" style={{height: '40px', overflow: 'hidden'}}>{description}</p>
          <div className="fw-bold fs-5 mt-1">&#8377;{price}</div>
        </div>
      </div>
    </div>
  );
};

export default FoodItem;
