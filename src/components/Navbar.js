// src/components/Navbar.js
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import CartSidebar from './CartSidebar';
import '../css/store.css'; // Reuse store.css for navbar styles

export default function Navbar() {
  const navigate = useNavigate();
  const { getTotalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [showCartSidebar, setShowCartSidebar] = useState(false);

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar__brand">tfi zindabad</div>
        <div className="navbar__search">
          <input type="text" placeholder="Search products..." className="search-input" />
          <button className="search-btn"><span className="material-icons-outlined">search</span></button>
        </div>
        <button className={`hamburger ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`navbar__menu ${isMenuOpen ? 'open' : ''}`}>
          <li><button onClick={() => navigate('/home')}>Home</button></li>
          <li><Link to="/fanverse">Fanverse</Link></li>
          <li><button onClick={() => navigate('/collections')}>Collections</button></li>
          <li><button onClick={() => setShowCartSidebar(true)} className="cart-btn"><span className="material-icons-outlined">shopping_cart</span>{getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}</button></li>
          <li className="profile-menu">
            <button
              onClick={() => setShowProfileCard(!showProfileCard)}
              className="profile-btn"
            >
              <span className="material-icons-outlined">person</span>
            </button>
            {showProfileCard && (
              <div className="profile-card">
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </div>
            )}
          </li>
        </ul>
      </nav>
      <div className="navbar-underline"></div>
      <CartSidebar isVisible={showCartSidebar} onClose={() => setShowCartSidebar(false)} />
    </>
  );
}
