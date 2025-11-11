// src/components/FeaturedProducts.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';

import '../css/featured.css';

export default function FeaturedProducts() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMounted, setIsMounted] = useState(false);


  useEffect(() => {
    setIsMounted(true);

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

  const handleOrderNow = async (product) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/login');
      return;
    }

    await addToCart({ id: product.id, name: product.name, price: product.price, image: product.image_url });
  };

  if (loading) return <div>Loading featured products...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <section className="featured-section">
      <h2 className="section-title">Featured Picks</h2>
      <div className="featured-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
            <div className="product-image">
              <img
                src={product.image_url}
                alt={product.name}
                onError={(e) => e.target.src = "/og1.jpg"}
              />
            </div>
            <div className="product-info">
              <h3 className="product-title">{product.name}</h3>
              <p className="product-price">₹{product.price}</p>
              <button className="btn-order-now" onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleOrderNow(product); }}>Order Now</button>
            </div>
          </div>
        ))}
      </div>
      <button className="btn-show-more">Show More</button>

    </section>
  );
}
