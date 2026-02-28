import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { EmailContext } from "../../Context/EmailContext";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import "./FoodDisplay.css";

const FoodSkeleton = () => {
  return (
    <Grid container spacing={2}>
      {Array.from(new Array(8)).map((_, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Box className="food-item">
            <Skeleton variant="rectangular" height={180} />
            <Box sx={{ p: 1 }}>
              <Skeleton width="70%" />
              <Skeleton width="90%" />
              <Skeleton width="40%" />
              <Skeleton variant="rectangular" height={36} />
            </Box>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

const FoodDisplay = () => {
  const navigate = useNavigate();
  const { cartItems, addToCart, removeFromCart } = useCart();
  const { food_list, url } = useContext(EmailContext);

  const loading = !food_list || food_list.length === 0;

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>

      <div className="food-items-grid">
        {loading ? (
          <FoodSkeleton />
        ) : (
          food_list.map((item) => {
            const inCart = cartItems.find(
              (cartItem) => cartItem._id === item._id
            );

            return (
              <div className="food-item" key={item._id}>
                <img
                  className="food-item-image"
                  src={url + "/images/" + item.image}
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
