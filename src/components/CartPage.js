// src/components/CartPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Navbar from './Navbar';
import Footer from './Footer';
import '../css/cart.css';

export default function CartPage() {
  const { cartItems, loading, updateQuantity, removeFromCart, getTotalPrice } = useCart();
  const [promoCode, setPromoCode] = useState("");

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const causeAmount = Math.round(subtotal * 0.05);
  const total = subtotal;

  const isEmpty = cartItems.length === 0;

  if (loading) {
  return (
    <div className="cart-page">
      <Navbar />
      <div className="cart-container">
          <div className="cart-header">
            <h1 className="cart-title">Your Cart</h1>
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading your cart...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <h1 className="cart-title">Your Cart</h1>
          <p className="cart-subtitle">Ready to step into the story?</p>
          <a href="/collections" className="btn-continue">← Continue Shopping</a>
        </div>

        {isEmpty ? (
          <div className="empty-cart">
            <div className="empty-icon">
              🎞️
            </div>
            <h2>Your cart is empty.</h2>
            <p>Time to find your swag.</p>
            <a href="/collections" className="btn-primary">Explore Collections →</a>
          </div>
        ) : (
          <div className="cart-content">
            {/* Items */}
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <img 
                      src={item.image}
                      alt={item.name}
                      onError={(e) => e.target.src = "https://via.placeholder.com/100x130/1a0a0a/FFFFFF?text=Prod"}
                    />
                  </div>
                  <div className="item-details">
                    <h3 className="item-title">{item.name}</h3>
                    <span className="item-film">{item.collection}</span>
                    <p className="item-price">₹{item.salePrice || item.price}.00</p>
                  </div>
                  <div className="item-quantity">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="qty-btn"
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="btn-remove"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}.00</span>
              </div>
              <div className="summary-row cause-row">
                <span>
                  <span className="cause-badge">❤️</span> 5% for Causes
                </span>
                <span>+ ₹{causeAmount}.00</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <strong>Total</strong>
                <strong>₹{total}.00</strong>
              </div>

              <div className="promo-section">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="promo-input"
                />
                <button className="btn-apply">Apply</button>
              </div>

              <button className="btn-checkout">
                Proceed to Checkout
              </button>

              <p className="secure-note">
                🔒 Secure checkout • Free shipping on orders over ₹999
              </p>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
