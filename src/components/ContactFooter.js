// src/components/ContactFooter.js
import React from 'react';
import '../css/contact-footer.css';

export default function ContactFooter() {
  return (
    <>
      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-content">
            <h2 className="section-title">Let’s Connect</h2>
            <p className="contact-subtitle">
              Have questions? Want to collab? Just say hi.
            </p>
            <a 
              href="https://wa.me/91XXXXXXXXXX" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <svg className="whatsapp-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M17.472,14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94,1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198,0-.52.074-.792.372-.272.297-1.04,1.016-1.04,2.479,0,1.462,1.065,2.875,1.213,3.074.149.198,2.096,3.2,5.077,4.487.709.306,1.262.489,1.694.625.712.227,1.36.195,1.871.118.571-.085,1.758-.719,2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347ZM12,22C6.477,22,2,17.523,2,12S6.477,2,12,2s10,4.477,10,10-4.477,10-10,10ZM12,0C5.373,0,0,5.373,0,12s5.373,12,12,12,12-5.373,12-12S18.627,0,12,0Z"/>
              </svg>
              Chat on WhatsApp
            </a>
            <div className="contact-social">
              <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-twitter"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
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
    </>
  );
}