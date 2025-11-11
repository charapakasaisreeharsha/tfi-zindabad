import React, { memo } from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../css/cart-sidebar.css';

const CartSidebar = memo(function CartSidebar({ isVisible, onClose }) {
  const { cartItems, getTotalPrice, getTotalItems } = useCart();
  const navigate = useNavigate();

  if (!isVisible) return null;

  const handleCheckout = () => {
    onClose();
    navigate('/cart');
  };

  return ReactDOM.createPortal(
    <div className="cart-sidebar-overlay" onClick={onClose}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-sidebar-header">
          <h3>Your Cart ({getTotalItems()})</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="cart-sidebar-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>₹{item.price} × {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-total">
                <strong>Total: ₹{getTotalPrice()}</strong>
              </div>

              <button className="checkout-btn" onClick={handleCheckout}>
                View Cart & Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
});

export default CartSidebar;
