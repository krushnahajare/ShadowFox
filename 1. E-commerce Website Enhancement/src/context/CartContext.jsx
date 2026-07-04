import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('agriCart');
      if (savedCart) {
        return JSON.parse(savedCart);
      }
    } catch (error) {
      console.error('Failed to parse cart from localStorage', error);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('agriCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (productToAdd) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(item => item.product === productToAdd._id);
      
      if (existingIndex >= 0) {
        const newCart = [...prevCart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + 1
        };
        return newCart;
      } else {
        return [
          ...prevCart,
          {
            product: productToAdd._id,
            name: productToAdd.name,
            price: productToAdd.price,
            quantity: 1,
            image: productToAdd.image && productToAdd.image !== 'no-photo.jpg' 
              ? (productToAdd.image.startsWith('http') ? productToAdd.image : `http://localhost:5000/${productToAdd.image}`)
              : 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500&q=60'
          }
        ];
      }
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    setCart((prevCart) => {
      if (newQuantity <= 0) {
        return prevCart.filter(item => item.product !== productId);
      }
      return prevCart.map(item => 
        item.product === productId ? { ...item, quantity: newQuantity } : item
      );
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter(item => item.product !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems }}>
      {children}
    </CartContext.Provider>
  );
};
