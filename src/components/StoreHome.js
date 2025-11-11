// src/components/StoreHome.js
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import '../css/store.css';
import Navbar from './Navbar';
import FeaturedProducts from './FeaturedProducts';
import FilmUniverses from './FilmUniverses';
import OurStory from './OurStory';
import ContactFooter from './ContactFooter';

export default function StoreHome() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState('next'); // 'next' or 'prev'

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setProducts(data || []);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const nextSlide = useCallback(() => {
    if (products.length > 0) {
      setDirection('next');
      setCurrentSlide((prev) => (prev + 1) % products.length);
    }
  }, [products.length]);

  const prevSlide = () => {
    if (products.length > 0) {
      setDirection('prev');
      setCurrentSlide((prev) => (prev - 1 + products.length) % products.length);
    }
  };

  // Auto-rotate
  useEffect(() => {
    if (products.length > 0) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [nextSlide, products.length]);

  if (loading) return <div>Loading store...</div>;
  if (error) return <div>Error: {error}</div>;
  if (products.length === 0) return <div>No products available</div>;

  const product = products[currentSlide];

  return (
    <div className="store-home">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-particles">
            {[...Array(10)].map((_, i) => <div key={`particle-${i}`} className="particle" />)}
          </div>
        <div className="hero-bg">
          <motion.div
            className="absolute inset-0 opacity-30"
            animate={{
              background: [
                "radial-gradient(circle at 0% 0%, var(--cs-primary) 0%, transparent 50%)",
                "radial-gradient(circle at 100% 100%, var(--cs-primary) 0%, transparent 50%)",
                "radial-gradient(circle at 0% 0%, var(--cs-primary) 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        {/* Sliding Carousel Container */}
        <div className="hero-carousel">
          <motion.div
            key={currentSlide}
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="hero-slide"
          >
            <div className="hero-card">
              <div className="hero-image">
                <img
                  src={product.image_url}
                  alt={product.name}
                  onError={(e) => e.target.src = "/og1.jpg"}
                />
              </div>
              <div className="hero-content">
                <h2 className="hero-product-title">{product.name}</h2>
                <p className="hero-product-desc">{product.description}</p>
                <button className="btn-buy" onClick={() => navigate(`/product/${product.id}`)}>Buy Now</button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Navigation Dots */}
        <div className="carousel-dots">
          {products.map((product, i) => (
            <button
              key={`dot-${product.id}`}
              className={`dot ${i === currentSlide ? 'active' : ''}`}
              onClick={() => {
                setDirection(i > currentSlide ? 'next' : 'prev');
                setCurrentSlide(i);
              }}
            />
          ))}
        </div>

        {/* Arrow Buttons (Optional) */}
        <button className="carousel-arrow left" onClick={prevSlide}>‹</button>
        <button className="carousel-arrow right" onClick={nextSlide}>›</button>
      </section>

      <FeaturedProducts />

      <div className="explore-fan-universes-title">
        <h2>Explore Fan Universes</h2>
      </div>

      <FilmUniverses />

      <OurStory />

      <ContactFooter />
    </div>
  );
}
