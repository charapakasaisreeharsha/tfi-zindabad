import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';

import '../css/view-product.css';

export default function ViewProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('M');


  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;
        setProduct(data);
      } catch (err) {
        console.error('Failed to fetch product:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/login');
      return;
    }

    await addToCart({ id: product.id, name: product.name, price: product.price, image: product.image_url });
  };

  const handleBuyNow = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/login');
      return;
    }

    if (!isInCart(product.id)) {
      await addToCart({ id: product.id, name: product.name, price: product.price, image: product.image_url });
    }
    navigate('/cart');
  };

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  if (loading) return <div className="loading">Loading product...</div>;
  if (error || !product) return <div className="error">Product not found</div>;

  return (
    <div className="view-product">
      <Navbar />
      <div className="product-container">
        <div className="product-image">
          <img src={product.image_url} alt={product.name} onError={(e) => e.target.src = "/og1.jpg"} />
        </div>
        <div className="product-details">
          <h1 className="product-name">{product.name}</h1>
          <p className="product-price">₹{product.price}</p>
          <p className="product-description">{product.description}</p>

          <div className="size-selector">
            <label>Size:</label>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
              <option value="XXL">XXL</option>
            </select>
          </div>

          <div className="quantity-selector">
            <label>Quantity:</label>
            <button onClick={decreaseQuantity}>-</button>
            <span>{quantity}</span>
            <button onClick={increaseQuantity}>+</button>
          </div>

          <div className="buttons">
            <button className="btn-add-cart" onClick={handleAddToCart}>Add to Cart</button>
            <button className="btn-buy-now" onClick={handleBuyNow}>Buy Now</button>
          </div>

          <div className="social-share">
            <span>Share:</span>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={`https://twitter.com/intent/tweet?url=${window.location.href}&text=${product.name}`} target="_blank" rel="noopener noreferrer">Twitter</a>
            {/* Add more as needed */}
          </div>

          <div className="delivery-info">
            <p>Free delivery on orders over ₹500. Standard delivery 3-5 business days.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
