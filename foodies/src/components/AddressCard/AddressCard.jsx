import React from "react";
import "./AddressCard.css";

const labelIcons = {
  Home: "🏠",
  Work: "💼",
  Other: "📍",
};

const AddressCard = ({ address, isSelected, onSelect, onDelete }) => {
  const icon = labelIcons[address.label] || "📍";

  return (
    <div className={`address-card ${isSelected ? "address-card--selected" : ""}`}>
      {/* Remove Button (top right) */}
      <button
        className="address-card__remove"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(address.id);
        }}
        title="Remove address"
      >
        ✕
      </button>

      <div className="address-card__content">
        <div className="address-card__header">
          <span className="address-card__icon">{icon}</span>
          <div className="address-card__label-group">
             <h5 className="address-card__label-text m-0">{address.label || "Other"}</h5>
             <p className="address-card__contact-mini m-0 text-muted">
               {address.name} · {address.phoneNumber}
             </p>
          </div>
        </div>

        <div className="address-card__body">
          <p className="address-card__address-text">
            {address.flatNumber && <strong>{address.flatNumber}, </strong>}
            {address.fullAddress}
          </p>
          {address.landmark && (
            <p className="address-card__landmark-text text-muted">
              Near: {address.landmark}
            </p>
          )}
        </div>

        <div className="address-card__footer">
          <button
            className={`deliver-here-btn ${isSelected ? "active" : ""}`}
            onClick={() => onSelect(address)}
          >
            {isSelected ? "✔ DELIVERING HERE" : "DELIVER HERE"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddressCard;
