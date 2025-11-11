// src/components/Footer.js
import React from 'react';
import '../css/contact-footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3 className="footer-logo">Tfi Zindabad</h3>
          <p className="footer-tagline">FOR THE FANS. BY THE FANS.</p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h4>Explore</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#collections">Collections</a></li>
              <li><a href="#universes">Film Universes</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy</a></li>
              <li><a href="#terms">Terms</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h4>Follow</h4>
            <ul className="social-list">
              <li><a href="#">Instagram</a></li>
              <li><a href="#">X</a></li>
              <li><a href="#">YouTube</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} tfi zindabad. Inspired by Telugu cinema fandom.</p>
        <p className="footer-credit">
          Unofficial fan initiative. Not affiliated with film studios.
        </p>
      </div>
    </footer>
  );
}
