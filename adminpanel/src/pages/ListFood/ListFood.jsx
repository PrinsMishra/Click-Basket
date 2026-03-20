import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./ListFood.css";
import { deleteFood, getFoodListByRestaurant } from "../../services/foodService";

const ListFood = ({ restaurant }) => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    try {
      setLoading(true);
      const data = await getFoodListByRestaurant(restaurant.id);
      setList(data);
    } catch (error) {
      toast.error("Error while reading your menu.");
    } finally {
      setLoading(false);
    }
  };

  const removeFood = async (foodId) => {
    if (window.confirm("Are you sure you want to remove this item?")) {
      try {
        const success = await deleteFood(foodId);
        if (success) {
          toast.success("Food removed.");
          await fetchList();
        } else {
          toast.error("Error occurred while removing the food.");
        }
      } catch (error) {
        toast.error("Error occurred while removing the food.");
      }
    }
  };

  useEffect(() => {
    if (restaurant && restaurant.id) {
      fetchList();
    }
  }, [restaurant]);

  if (loading) return (
      <div className="d-flex justify-content-center align-items-center" style={{minHeight: '400px'}}>
          <div className="spinner-border text-primary" role="status"></div>
      </div>
  );

  return (
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-12 px-lg-5">
            <div className="card border-0 shadow-sm overflow-hidden">
                <div className="card-header bg-white border-bottom py-4 px-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <div>
                        <h4 className="mb-1 fw-800" style={{color: '#282C3F'}}>Your Menu Items</h4>
                        <p className="text-muted mb-0 small">Manage and update your restaurant's digital menu</p>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                        <div className="bg-light p-2 px-3 rounded-pill border">
                            <i className="bi bi-stack me-2 text-primary"></i>
                            <span className="fw-bold">{list.length} Items Listed</span>
                        </div>
                    </div>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead style={{backgroundColor: '#F9FAFB'}}>
                                <tr>
                                    <th className="ps-4 py-3">Dish Image</th>
                                    <th>Dish Name</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Availability</th>
                                    <th className="text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {list.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5 text-muted">
                                            <div className="mb-3"><i className="bi bi-inbox fs-1 opacity-25"></i></div>
                                            <h5 className="mb-0">Your menu is empty.</h5>
                                            <p className="small mb-0">Add delicious food items to see them here.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    list.map((item, index) => (
                                        <tr key={index}>
                                            <td className="ps-4 py-3">
                                                <div className="position-relative d-inline-block">
                                                    <img src={item.imageUrl} alt="" className="rounded shadow-sm" height={60} width={60} style={{objectFit: 'cover'}} />
                                                </div>
                                            </td>
                                            <td className="align-middle fw-600 fs-6">{item.name}</td>
                                            <td className="align-middle">
                                                <span className="badge rounded-pill bg-light text-dark border py-2 px-3 fw-500">
                                                    {item.category}
                                                </span>
                                            </td>
                                            <td className="align-middle fw-bold text-dark">&#8377;{item.price}.00</td>
                                            <td className="align-middle">
                                                <div className="form-check form-switch cursor-pointer">
                                                    <input className="form-check-input" type="checkbox" id={`switch-${index}`} defaultChecked readOnly />
                                                    <label className="form-check-label text-success small fw-bold" htmlFor={`switch-${index}`}>IN STOCK</label>
                                                </div>
                                            </td>
                                            <td className="align-middle text-center">
                                                <div className="dropdown">
                                                    <button className="btn btn-light btn-sm border-0 dropdown-toggle" type="button" data-bs-toggle="dropdown">
                                                        Manage
                                                    </button>
                                                    <ul className="dropdown-menu shadow border-0 p-2">
                                                        <li><button className="dropdown-item py-2 rounded d-flex align-items-center gap-2"><i className="bi bi-pencil-square text-primary"></i> Edit Item</button></li>
                                                        <li><hr className="dropdown-divider opacity-10" /></li>
                                                        <li><button className="dropdown-item py-2 rounded text-danger d-flex align-items-center gap-2" onClick={() => removeFood(item.id)}><i className="bi bi-trash3 text-danger"></i> Delete item</button></li>
                                                    </ul>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ListFood;
