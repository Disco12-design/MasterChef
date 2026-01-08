import React, { useEffect, useState } from 'react';
import { useCart } from "../../Context/CartContext"; 
import { useNavigate } from 'react-router-dom'; 
import axios from "axios";
import './PlaceOrder.css';

const PlaceOrder = () => {
  const { cartItems, token, url } = useCart();
    const navigate = useNavigate()
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    province: "",
    postalCode: "",
    phone: ""
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 0 ? 45 : 0;
  const total = subtotal + deliveryFee;

  const placeOrder = async (event) => {
    event.preventDefault();

    const orderItems = cartItems.map(item => ({
      _id: item._id,
      name: item.name,
      description: item.description,
      image: item.image,
      price: item.price,
      quantity: item.quantity
    }));

    const orderData = {
      address: data,
      items: orderItems,
      amount: total
    };

    try {
      const response = await axios.post(
        `${url}/api/order/place`,
        orderData,
        { headers: { token } }
      );

      if (response.data.success) {
        const { session_url } = response.data;
        window.location.replace(session_url);
      } else {
        alert("Error placing order");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong placing order!");
    }
  };


  useEffect(() => {
    if (!token || subtotal === 0) {
      navigate('/cart');
    }
  }, [token, subtotal, navigate]);

  return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>

        <div className="multi-fields">
          <input
            required
            name='firstName'
            onChange={onChangeHandler}
            value={data.firstName}
            type="text"
            placeholder='First name'
          />
          <input
            required
            name='lastName'
            onChange={onChangeHandler}
            value={data.lastName}
            type="text"
            placeholder='Last name'
          />
        </div>
        <input
          required
          name='email'
          onChange={onChangeHandler}
          value={data.email}
          type="email"
          placeholder='Email Address'
        />
        <input
          required
          name='street'
          onChange={onChangeHandler}
          value={data.street}
          type="text"
          placeholder='Street Address'
        />
        <input
          required
          name='city'
          onChange={onChangeHandler}
          value={data.city}
          type="text"
          placeholder='City'
        />
        <input
          required
          name='province'
          onChange={onChangeHandler}
          value={data.province}
          type="text"
          placeholder='Province'
        />
        <div className="multi-fields">
          <input
            required
            name='postalCode'
            onChange={onChangeHandler}
            value={data.postalCode}
            type="text"
            placeholder='Postal Code'
          />
          <input
            required
            name='phone'
            onChange={onChangeHandler}
            value={data.phone}
            type="text"
            placeholder='Phone Number'
          />
        </div>
      </div>

      {/* Right Section: Order Summary */}
      <div className="place-order-right">
        <h3 className="order-summary-title">Order Summary</h3>
        <p className="order-summary-subtitle">Review your order before confirming</p>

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
            <span><strong>Total</strong></span>
            <span><strong>R{total.toFixed(2)}</strong></span>
          </div>
        </div>

        <button type="submit" className="confirm-order-btn">
          ✅ Confirm Order
        </button>
      </div>
    </form>
  );
};

export default PlaceOrder;
