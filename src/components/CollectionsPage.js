// src/components/CollectionsPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useCart } from '../context/CartContext';
import { supabase } from '../lib/supabase';
import '../css/collections.css';

const collections = [
  "All Products",
  "Paws & Claws",
  "Dreams in Concrete",
  "Silent Flame",
  "Songs Of Soil",
  "OG Collection",
  "Fragrance of Time",
  "Joyful Melancholy",
  "The Prince"
];

export default function CollectionsPage() {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState("All Products");
  const [sortBy, setSortBy] = useState("popular");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        if (isMounted) setProducts(data || []);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleFavorite = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      addToCart(product);
    }
  };

  const filteredProducts = selectedCollection === "All Products"
    ? products
    : products.filter(p => p.category === selectedCollection);

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  if (loading) return <div>Loading collections...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="collections-page">
      <Navbar />

      <div className="content-wrapper">
        {/* Sidebar */}
        <aside className="sidebar">
          <h3>Happy Shopping!!</h3>
          <ul>
            {collections.map((collection) => (
              <li
                key={collection}
                className={selectedCollection === collection ? 'active' : ''}
                onClick={() => setSelectedCollection(collection)}
              >
                {collection}
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="store-hero">
            <img src="/og1.jpg" alt="OG Collection" className="hero-image" />
          </div>
          <header className="page-header">
            <h1>All Products</h1>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-dropdown"
            >
              <option value="popular">Most popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </header>

          <div className="products-grid">
            {paginatedProducts.map((product) => (
              <div key={product.id} className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
                <div className="product-image">
                  <button
                    className="favorite-btn"
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(product.id); }}
                  >
                    <span className="material-icons-outlined">
                      favorite_border
                    </span>
                  </button>
                  <img
                    src={product.image_url}
                    alt={product.name}
                    onError={(e) => e.target.src = "https://via.placeholder.com/300x400/FFFFFF?text=Product"}
                  />
                  {product.sale && <span className="sale-badge">Sale</span>}
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.name}</h3>
                  <div className="product-price">
                    <span className="current-price">
                      ₹{product.price}.00
                    </span>
                  </div>
                  <button
                    className="btn-order"
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                  >
                    ORDER NOW
                  </button>
                  <p className="more-options">More options</p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, index) => {
                const pageNum = index + 1;
                return (
                  <button
                    key={`page-${pageNum}`}
                    onClick={() => handlePageChange(pageNum)}
                    className={`pagination-btn ${currentPage === pageNum ? 'active' : ''}`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
