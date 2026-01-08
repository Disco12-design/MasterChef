import React, { useContext } from "react";
import { useCart } from "../../Context/CartContext";
import { useNavigate } from "react-router-dom";
import { EmailContext } from "../../Context/EmailContext";
import "./Cart.css";

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, removeItemCompletely, token } = useCart();
  const { url } = useContext(EmailContext);
  const navigate = useNavigate();

  // If not logged in
  if (!token) {
    return (
      <div className="cart-page not-logged-in">
        <h2>Your Cart</h2>
        <p className="empty-cart">
          You must be logged in to view your cart.
        </p>
        <button onClick={() => navigate("/login")} className="login-btn">
          🔑 Login
        </button>
      </div>
    );
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = subtotal > 0 ? 45 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-layout">
          {/* Left: Cart Items */}
          <div className="cart-items-container">
            {cartItems.map((item) => (
              <div key={item._id} className="cart-item">
                <img
                  src={url + "/images/" + item.image}
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                  <p className="item-price">R{item.price}.00 each</p>

                  <div className="quantity-section">
                    <div className="quantity-controls">
                      <button onClick={() => removeFromCart(item._id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => addToCart(item)}>+</button>
                    </div>
                    <p className="item-total">
                      R{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <button
                    className="remove-item-btn"
                    onClick={() => removeItemCompletely(item._id)}
                  >
                    🗑 Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Order Summary */}
          <div className="order-summary">
            <h3 className="order-summary-title">Order Summary</h3>
            <p className="order-summary-subtitle">
              Review your order before checkout
            </p>

            <div className="order-items-list">
              {cartItems.map((item) => (
                <div key={item._id} className="order-item">
                  <span className="order-item-name">{item.name}</span>
                  <span className="order-item-quantity">x{item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="order-divider"></div>

            <div className="order-totals">
              <div className="order-line">
                <span>Subtotal</span>
                <span>R{subtotal.toFixed(2)}</span>
              </div>

              <div className="order-line">
                <span>Delivery Fee</span>
                <span>R{deliveryFee.toFixed(2)}</span>
              </div>

              <div className="order-line total-line">
                <span>
                  <strong>Total</strong>
                </span>
                <span>
                  <strong>R{total.toFixed(2)}</strong>
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate("/order")}
              className="checkout-btn"
            >
              🛒 Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
