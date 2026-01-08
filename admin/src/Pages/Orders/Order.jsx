import React, { useEffect, useState } from "react";
import "./Order.css";
import axios from "axios";
import { toast } from "react-toastify";

const Order = ({ url }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    const response = await axios.get(url + "/api/order/list");

    if (response.data.success) {
      setOrders(response.data.data);
      console.log(response.data.data);
    } else {
      toast.error("Error with order");
    }
  };

  const statusHandler = async (event, orderId) => {
    const response = await axios.post(url + "/api/order/status", {
      orderId,
      status: event.target.value,
    });
    if (response.data.success) {
      await fetchAllOrders();
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="order add">
      <div className="order-list">
        {orders.map((order, index) => {
          return (
            <React.Fragment key={index}>
              <div className="order-card">
                <p className="order-item">
                  <img src="Images/box.png" alt="" />
                  {order.items.map((item, itemIndex) => {
                    if (itemIndex === order.items.length - 1) {
                      return item.name + " X " + item.quantity;
                    } else {
                      return item.name + " X " + item.quantity + " ,";
                    }
                  })}
                </p>

                <p className="order-item-name">
                  {order.address.firstName + " " + order.address.lastName}
                </p>
                <p className="order-item-address">
                  {order.address.street + " "}
                </p>
                <p className="order-item-city">{order.address.city + " "}</p>
                <div className="order-item-phone">{order.address.phone}</div>
                <p className="order-phone">Items: {order.items.length}</p>

                <div className="order-amount">
                  <p>R {order.amount}</p>
                </div>

                <select
                  onChange={(event) => statusHandler(event, order._id)}
                  value={order.status}
                  className="order-status"
                >
                  <option value="Food Processing">Food Processing</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>

              {/* Add divider between orders, but not after the last one */}
              {index < orders.length - 1 && (
                <div className="order-divider"></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default Order;
