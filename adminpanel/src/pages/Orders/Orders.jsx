import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import { fetchOrdersByRestaurant, updateOrderStatus } from "../../services/orderService";
import { toast } from "react-toastify";

const Orders = ({ restaurant }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await fetchOrdersByRestaurant(restaurant.id);
      setData(response);
    } catch (error) {
      toast.error("Unable to display the orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (event, orderId) => {
    try {
      const success = await updateOrderStatus(orderId, event.target.value);
      if (success) {
        toast.success("Order status updated.");
        await fetchOrders();
      }
    } catch (error) {
      toast.error("Failed to update status.");
    }
  };

  useEffect(() => {
    if (restaurant && restaurant.id) {
      fetchOrders();
    }
  }, [restaurant]);

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{minHeight: '400px'}}>
        <div className="spinner-border text-primary" role="status"></div>
    </div>
  );

  return (
    <div className="container-fluid py-4">
      {/* Header Stat Cards */}
      <div className="row g-4 mb-5 px-lg-5">
          <div className="col-md-3">
              <div className="card shadow-sm border-0 bg-white p-4">
                  <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle bg-primary bg-opacity-10 p-3 text-primary">
                          <i className="bi bi-cart-check fs-4"></i>
                      </div>
                      <div>
                          <h3 className="mb-0 fw-bold">{data.length}</h3>
                          <p className="text-muted small mb-0 fw-500">Total Orders</p>
                      </div>
                  </div>
              </div>
          </div>
          <div className="col-md-3">
              <div className="card shadow-sm border-0 bg-white p-4">
                  <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle bg-warning bg-opacity-10 p-3 text-warning">
                          <i className="bi bi-hourglass-split fs-4"></i>
                      </div>
                      <div>
                          <h3 className="mb-0 fw-bold">{data.filter(o => o.orderStatus === 'Food Preparing').length}</h3>
                          <p className="text-muted small mb-0 fw-500">Preparing</p>
                      </div>
                  </div>
              </div>
          </div>
          <div className="col-md-3">
              <div className="card shadow-sm border-0 bg-white p-4">
                  <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle bg-info bg-opacity-10 p-3 text-info">
                          <i className="bi bi-bicycle fs-4"></i>
                      </div>
                      <div>
                          <h3 className="mb-0 fw-bold">{data.filter(o => o.orderStatus === 'Out for delivery').length}</h3>
                          <p className="text-muted small mb-0 fw-500">Out for Delivery</p>
                      </div>
                  </div>
              </div>
          </div>
          <div className="col-md-3">
              <div className="card shadow-sm border-0 bg-white p-4">
                  <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle bg-success bg-opacity-10 p-3 text-success">
                          <i className="bi bi-check2-all fs-4"></i>
                      </div>
                      <div>
                          <h3 className="mb-0 fw-bold">{data.filter(o => o.orderStatus === 'Delivered').length}</h3>
                          <p className="text-muted small mb-0 fw-500">Successful</p>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      <div className="row px-lg-5">
        <div className="col-12 px-0">
            <div className="card border-0 shadow-sm overflow-hidden">
                <div className="card-header bg-white py-4 px-4 d-flex align-items-center justify-content-between border-bottom">
                    <h4 className="mb-0 fw-800" style={{color: '#282C3F'}}>Recent Orders</h4>
                    <button className="btn btn-outline-dark btn-sm rounded-pill px-4 fw-bold" onClick={fetchOrders}>
                        <i className="bi bi-arrow-clockwise me-2"></i> Refresh
                    </button>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead style={{backgroundColor: '#F9FAFB'}}>
                                <tr>
                                    <th className="ps-4 py-3">Customer Profile</th>
                                    <th>Ordered Items & Quantity</th>
                                    <th>Amount (&#8377;)</th>
                                    <th className="text-center">Action Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="text-center py-5 text-muted">
                                            <div className="mb-3"><i className="bi bi-basket fs-1 opacity-25"></i></div>
                                            <h5 className="mb-0">No active orders yet.</h5>
                                            <p className="small mb-0">Hang tight, orders will start rolling in!</p>
                                        </td>
                                    </tr>
                                ) : (
                                    data.map((order, index) => (
                                        <tr key={index}>
                                            <td className="ps-4 py-4">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="rounded-circle bg-light d-flex align-items-center justify-content-center border" style={{width: '45px', height: '45px'}}>
                                                        <i className="bi bi-person text-secondary"></i>
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold mb-0" style={{fontSize: '14px', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis'}}>{order.email}</div>
                                                        <div className="small text-muted mb-1"><i className="bi bi-person-badge me-1"></i> User ID: {order.userId}</div>
                                                        <div className="small text-muted mb-1"><i className="bi bi-calendar3 me-1"></i> {new Date(order.orderDate).toLocaleString()}</div>
                                                        <div className="small text-muted"><i className="bi bi-geo-alt me-1"></i> {order.userAddress}</div>
                                                        <div className="small text-muted mt-1 fw-bold"><i className="bi bi-telephone text-primary me-1"></i> {order.phoneNumber}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="align-middle py-4">
                                                <div className="d-flex flex-wrap gap-2">
                                                    {order.orderedItems.map((item, idx) => (
                                                        <span key={idx} className="badge bg-light text-dark border p-2 fw-500 rounded-3">
                                                            {item.name} <span className="text-primary fw-bold mx-1">×</span> {item.quantity}
                                                        </span>
                                                    ))}
                                                </div>
                                                <div className="mt-2 text-muted fw-bold small">ID: <span className="fw-normal">{order.id.substring(0,8)}...</span></div>
                                            </td>
                                            <td className="align-middle fw-800 text-dark fs-5">&#x20B9;{order.amount.toFixed(2)}</td>
                                            <td className="align-middle text-center py-4">
                                                <select
                                                    className={`form-select form-select-sm mx-auto fw-bold py-2 rounded-3 text-center ${order.orderStatus === 'Delivered' ? 'bg-success bg-opacity-10 text-success border-success' : 'bg-primary bg-opacity-10 text-primary border-primary'}`}
                                                    style={{width: '180px'}}
                                                    onChange={(event) => updateStatus(event, order.id)}
                                                    value={order.orderStatus}
                                                >
                                                    <option value="Food Preparing">🥘 Food Preparing</option>
                                                    <option value="Out for delivery">🚴 Out for Delivery</option>
                                                    <option value="Delivered">🎉 Delivered</option>
                                                </select>
                                                <div className="mt-2 small text-muted fst-italic">Auto-updated on selection</div>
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

export default Orders;
