import React, { useContext, useEffect, useState } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import { 
  fetchSavedAddresses, 
  deleteAddress, 
  saveNewAddress 
} from "../../service/addressService";
import AddressCard from "../../components/AddressCard/AddressCard";
import AddNewAddressModal from "../../components/AddNewAddressModal/AddNewAddressModal";
import { calculateCartTotals } from "../../util/cartUtils";
import { assets } from "../../assets/assets";
import { toast } from "react-toastify";
import { createOrder } from "../../service/orderService";


const PlaceOrder = () => {
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(false);

  const { foodList, quantities, token, setQuantities } = useContext(StoreContext);
  const navigate = useNavigate();

  // Filter items in the cart
  const cartItems = foodList.filter((food) => quantities[food.id] > 0);

  // Totals calculation
  const { subtotal, tax, total } = calculateCartTotals(cartItems, quantities);

  // Fetch addresses on mount
  useEffect(() => {
    if (token) {
      loadAddresses();
    }
  }, [token]);

  const loadAddresses = async () => {
    try {
      setIsLoadingAddresses(true);
      const addresses = await fetchSavedAddresses(token);
      setSavedAddresses(addresses);
      
      // Sync with global header location
      const globalLocStr = localStorage.getItem("userLocation");
      if (globalLocStr) {
        const globalLoc = JSON.parse(globalLocStr);
        
        // Exact match by label or address
        const matched = addresses.find(a => 
          a.label === globalLoc.label || 
          a.fullAddress === globalLoc.label ||
          (a.latitude === globalLoc.lat && a.longitude === globalLoc.lng)
        );

        if (matched) {
          setSelectedAddress(matched);
        } else {
          // If no match in saved, set a "Virtual" address based on header
          // This will be shown as "Current Selection"
          const virtualAddress = {
            id: 'virtual',
            label: 'Selected Location',
            fullAddress: globalLoc.label,
            latitude: globalLoc.lat,
            longitude: globalLoc.lng,
            isVirtual: true
          };
          // Pre-select the header location if no saved address is selected
          setSelectedAddress(virtualAddress);
        }
      } else if (addresses.length > 0 && !selectedAddress) {
        setSelectedAddress(addresses[0]);
      }
    } catch (error) {
      console.error("Error loading addresses:", error);
    } finally {
      setIsLoadingAddresses(false);
    }
  };

  const handleSaveModalAddress = async (addressData) => {
    try {
      const saved = await saveNewAddress(addressData, token);
      setSavedAddresses((prev) => [...prev, saved]);
      setSelectedAddress(saved);
      setIsModalOpen(false);
    } catch (error) {
      alert("Failed to save address. Please try again.");
    }
  };

  const handleDeleteAddress = async (addressId) => {
    if (window.confirm("Are you sure you want to remove this address?")) {
      try {
        await deleteAddress(addressId, token);
        setSavedAddresses((prev) => prev.filter((a) => a.id !== addressId));
        if (selectedAddress?.id === addressId) {
          setSelectedAddress(null);
        }
      } catch (error) {
        alert("Failed to delete address.");
      }
    }
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    if (!selectedAddress) {
      toast.warning("Please select a delivery address.");
      return;
    }

    if (selectedAddress.isVirtual) {
        // If it's a virtual address from header, we need them to save it properly first
        // Open modal with pre-filled location
        setIsModalOpen(true);
        return;
    }

    if (cartItems.length === 0) {
        toast.warning("Your cart is empty.");
        return;
    }

    // Assuming one restaurant per order (picking from first item)
    const restaurantId = cartItems[0].restaurantId;
    const restaurantName = cartItems[0].restaurantName;

    const orderData = {
        addressId: selectedAddress.id,
        userAddress: `${selectedAddress.label || 'Home'}: ${selectedAddress.flatNumber || ''}, ${selectedAddress.fullAddress || ''}`,
        phoneNumber: selectedAddress.phoneNumber || 'N/A',
        email: 'user@example.com', // In real app, get from user context
        amount: total,
        paymentStatus: 'Pending',
        orderStatus: 'Food Preparing',
        restaurantId: restaurantId,
        restaurantName: restaurantName,
        orderedItems: cartItems.map(item => ({
            foodId: item.id,
            name: item.name,
            quantity: quantities[item.id],
            price: item.price
        }))
    };

    try {
        await createOrder(orderData, token);
        
        // UI Success Flow
        toast.success("Yay! Your order has been placed successfully. 🍕", {
            position: "top-center",
            autoClose: 3000,
        });

        // Clear the cart
        setQuantities({});
        setSelectedAddress(null);
        
        // Stay for 2 seconds then navigate
        setTimeout(() => {
            navigate("/myorders");
        }, 2000);
    } catch (error) {
        console.error("Error creating order:", error);
        toast.error("Failed to place order. Please try again.");
    }
  };

  return (
    <div className="checkout-page-wrapper">
      <div className="checkout-container container">
        <div className="row g-5">
          
          {/* LEFT: Address Section */}
          <div className="col-lg-8">
            <div className="checkout-login-section mb-4">
              <div className="section-status-icon">✓</div>
              <div className="section-info">
                <span className="section-title">Logged in as Prince</span>
              </div>
            </div>

            <div className="address-selection-section">
              <div className="checkout-header-with-icon d-flex align-items-center gap-3 mb-4">
                <div className="black-geo-icon-box">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <div>
                  <h4 className="m-0 fw-bold">Select delivery address</h4>
                  <p className="m-0 text-muted small">You have saved addresses in this location</p>
                </div>
              </div>

              <div className="address-layout-grid">
                {isLoadingAddresses ? (
                  <div className="py-4 text-center">Loading your addresses...</div>
                ) : (
                  <>
                    {/* Virtual card for Header Location IF not saved */}
                    {selectedAddress?.isVirtual && (
                       <AddressCard
                         key="virtual"
                         address={selectedAddress}
                         isSelected={true}
                         onSelect={() => {}}
                         onDelete={() => setSelectedAddress(null)}
                       />
                    )}

                    {savedAddresses.map((addr) => (
                      <AddressCard
                        key={addr.id}
                        address={addr}
                        isSelected={selectedAddress?.id === addr.id}
                        onSelect={setSelectedAddress}
                        onDelete={handleDeleteAddress}
                      />
                    ))}

                    {/* Styled "Add New" Card */}
                    <div className="swiggy-add-card" onClick={() => setIsModalOpen(true)}>
                      <div className="swiggy-add-card__icon">
                         <i className="bi bi-geo-fill"></i>
                      </div>
                      <div className="swiggy-add-card__body">
                        <h5>Add New Address</h5>
                        <p>Save your current location or manually select a spot on the map.</p>
                        <button className="swiggy-add-btn">ADD NEW</button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Bill & Order Summary */}
          <div className="col-lg-4">
            <div className="checkout-right-card p-4 shadow-sm">
              <div className="checkout-store-header d-flex align-items-center gap-3 mb-4">
                 <img src={assets.logo} alt="Click Basket" className="mini-store-img" />
                 <div>
                   <h5 className="m-0 fw-bold">Click Basket</h5>
                   <p className="m-0 text-muted extra-small">Fast Delivery Service</p>
                 </div>
              </div>

              <div className="checkout-items-list mb-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="checkout-item-mini-row d-flex justify-content-between align-items-center py-2">
                    <div className="d-flex align-items-center gap-2">
                       <span className="dot-icon"></span>
                       <span className="mini-item-name">{item.name} x {quantities[item.id]}</span>
                    </div>
                    <span className="mini-item-price">&#8377;{(item.price * quantities[item.id]).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="checkout-bill-section">
                <h6 className="fw-bold mb-3">Bill Details</h6>
                <div className="bill-detail-row d-flex justify-content-between py-1">
                  <span>Item Total</span>
                  <span>&#8377;{subtotal.toFixed(2)}</span>
                </div>
                <div className="bill-detail-row d-flex justify-content-between py-1">
                  <span>Delivery Fee</span>
                  <span className="text-success">FREE</span>
                </div>
                <div className="bill-detail-row d-flex justify-content-between py-1 border-bottom pb-3">
                  <span>Taxes and Charges</span>
                  <span>&#8377;{tax.toFixed(2)}</span>
                </div>
                <div className="bill-detail-row total-pay-row d-flex justify-content-between pt-3">
                  <span className="fw-bold">TO PAY</span>
                  <span className="fw-bold fs-5">&#8377;{total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                className={`swiggy-final-btn w-100 mt-4 ${!selectedAddress ? 'disabled' : ''}`}
                onClick={onSubmitHandler}
                disabled={!selectedAddress}
              >
                PROCEED TO ORDER
              </button>
            </div>
          </div>

        </div>
      </div>

      <AddNewAddressModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveModalAddress}
        initialLocation={selectedAddress?.isVirtual ? selectedAddress : null}
      />
    </div>
  );
};

export default PlaceOrder;
