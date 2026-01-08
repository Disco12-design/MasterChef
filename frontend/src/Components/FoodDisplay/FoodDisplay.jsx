import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { EmailContext } from "../../Context/EmailContext";
import "./FoodDisplay.css";

const FoodDisplay = () => {
  const navigate = useNavigate();
  const { cartItems, addToCart, removeFromCart } = useCart();
  const { food_list,url } = useContext(EmailContext);

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>

      <div className="food-items-grid">
        {food_list && food_list.length > 0 ? (
          food_list.map((item) => {
            const inCart = cartItems.find(
              (cartItem) => cartItem._id === item._id
            );

            return (
              <div className="food-item" key={item._id}>
                <img
                  className="food-item-image"
                  src={url+ "/images/" +item.image}
                  alt={item.name}
                />
                <div className="food-item-info">
                  <p className="food-item-name">{item.name}</p>
                  <p className="food-item-desc">{item.description}</p>
                  <p className="food-item-price">R{item.price}</p>
                </div>

                {!inCart ? (
                  <button
                    className="add-to-cart"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>
                ) : (
                  <div className="quantity-controls">
                    <button onClick={() => removeFromCart(item._id)}>-</button>
                    <span>{inCart.quantity}</span>
                    <button onClick={() => addToCart(item)}>+</button>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <p className="loading-text">Loading menu...</p>
        )}
      </div>

      <button
        className="view-more"
        onClick={() => {
          navigate("/cart");
          window.scrollTo(0, 0);
        }}
      >
        Go to Cart
      </button>
    </div>
  );
};

export default FoodDisplay;
