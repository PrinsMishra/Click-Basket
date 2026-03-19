import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import { calculateCartTotals } from "../../util/cartUtils";
import "./CartDrawer.css";

const CartDrawer = () => {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    foodList, 
    quantities, 
    increaseQty, 
    decreaseQty, 
    removeFromCart 
  } = useContext(StoreContext);
  
  const navigate = useNavigate();

  // Filter items that are in the cart
  const cartItems = foodList.filter((food) => quantities[food.id] > 0);

  // Calculate totals
  const { subtotal, shipping, tax, total } = calculateCartTotals(cartItems, quantities);

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate("/order");
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`cart-drawer-backdrop ${isCartOpen ? "active" : ""}`} 
        onClick={() => setIsCartOpen(false)} 
      />

      {/* Drawer */}
      <div className={`cart-drawer ${isCartOpen ? "active" : ""}`}>
        <div className="cart-drawer-header">
          <button className="close-cart-btn" onClick={() => setIsCartOpen(false)}>
            ✕
          </button>
          <h3>Your Cart</h3>
        </div>

        <div className="cart-drawer-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart-message">
              <img 
                src="https://res.cloudinary.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/2xempty_cart_ybi5jt" 
                alt="Empty Cart" 
                width="200"
              />
              <p>Your cart is empty</p>
              <button className="start-shopping-btn" onClick={() => setIsCartOpen(false)}>
                SEE RESTAURANTS NEAR YOU
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-drawer-item">
                    <div className="item-info">
                      <p className="item-name">{item.name}</p>
                      <p className="item-price">&#8377;{(item.price * quantities[item.id]).toFixed(2)}</p>
                    </div>
                    <div className="item-controls">
                      <div className="qty-picker">
                        <button onClick={() => decreaseQty(item.id)}>-</button>
                        <span>{quantities[item.id]}</span>
                        <button onClick={() => increaseQty(item.id)}>+</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-drawer-footer">
                <div className="bill-details">
                  <p className="details-title">Bill Details</p>
                  <div className="bill-row">
                    <span>Item Total</span>
                    <span>&#8377;{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="bill-row">
                    <span>Delivery Fee</span>
                    <span>&#8377;{shipping.toFixed(2)}</span>
                  </div>
                  <div className="bill-row">
                    <span>GST and Restaurant Charges</span>
                    <span>&#8377;{tax.toFixed(2)}</span>
                  </div>
                  <div className="bill-row total">
                    <span>TO PAY</span>
                    <span>&#8377;{total.toFixed(2)}</span>
                  </div>
                </div>
                
                <button className="checkout-btn" onClick={handleCheckout}>
                  CHECKOUT ➔
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
