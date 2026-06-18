import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

export const CartContext = createContext();


export const CartProvider = ({ children }) => {
  const url = import.meta.env.VITE_BACKEND_URL || "https://masterchef-backend-ld1h.onrender.com";
  const [token, setToken] = useState(localStorage.getItem("token"));

 
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });


  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);


  // add to cart
  const addToCart = async (item) => {
    setCartItems((prev) => {
      const existingItem = prev.find((cartItem) => cartItem._id === item._id);
      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem._id === item._id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prev, { ...item, quantity: 1 }];
      }
    });

    if (token) {
      try {
        await axios.post(
          `${url}/api/cart/add`,
          { itemId: item._id },
          { headers: { token } }
        );
      } catch (error) {
        console.error("Error adding item to backend cart");
      }
    }
  };

  // Remove one item
  const removeFromCart = async (_id) => {
    setCartItems((prev) => {
      const existingItem = prev.find((cartItem) => cartItem._id === _id);
      if (!existingItem) return prev;

      if (existingItem.quantity === 1) {
        return prev.filter((cartItem) => cartItem._id !== _id);
      } else {
        return prev.map((cartItem) =>
          cartItem._id === _id
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        );
      }
    });

    if (token) {
      try {
        await axios.post(
          `${url}/api/cart/remove`,
          { itemId: _id },
          { headers: { token } }
        );
      } catch (error) {
        console.error("Error removing item from backend cart");
      }
    }
  };

  // Remove completely
  const removeItemCompletely = async (_id) => {
    setCartItems((prev) => prev.filter((cartItem) => cartItem._id !== _id));
    
    if (token) {
      try {
        await axios.post(
          `${url}/api/cart/remove`,
          { itemId: _id, removeAll: true }, 
          { headers: { token } }
        );
      } catch (error) {
        console.error("Error removing item completely from backend cart");
      }
    }
  };

  const loadCartData = async (token) => {
    const response = await axios.post(url+"/api/cart/get",{},{headers:{token}})
    setCartItems(response.data.cartData)
  }

  // Clear cart
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        removeItemCompletely,
        clearCart,
        token,      
        setToken,   
        url,       
        loadCartData, 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
