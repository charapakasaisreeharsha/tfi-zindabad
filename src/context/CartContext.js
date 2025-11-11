import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCart = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('carts')
        .select('*')
        .eq('user_id', user.id);

      if (error) throw error;
      setCartItems(data || []);
      setLoading(false);
    };

    fetchCart();
  }, []);

  const addToCart = async (product) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const existingItem = cartItems.find(item => item.product_id === product.id);
    if (existingItem) {
      await updateQuantity(existingItem.id, existingItem.quantity + 1);
    } else {
      const { data, error } = await supabase
        .from('carts')
        .insert({
          user_id: user.id,
          product_id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1
        })
        .select()
        .single();

      if (error) {
        console.error('Error adding to cart:', error);
      } else {
        setCartItems(prev => [...prev, data]);
      }
    }
  };

  const removeFromCart = async (id) => {
    const { error } = await supabase
      .from('carts')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error removing from cart:', error);
    } else {
      setCartItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const updateQuantity = async (id, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(id);
      return;
    }

    const { error } = await supabase
      .from('carts')
      .update({ quantity })
      .eq('id', id);

    if (error) {
      console.error('Error updating quantity:', error);
    } else {
      setCartItems(prev => prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const isInCart = (productId) => {
    return cartItems.some(item => item.product_id === productId);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      loading,
      addToCart,
      removeFromCart,
      updateQuantity,
      isInCart,
      getTotalPrice,
      getTotalItems
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
