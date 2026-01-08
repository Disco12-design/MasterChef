import React, { useState, useContext, useEffect } from 'react'
import './Orders.css'
import axios from 'axios'
import { CartContext } from '../../Context/CartContext'

const Orders = () => {

  const { url, token } = useContext(CartContext)
  const [data, setData] = useState([])

  const fetchOrders = async () => {
    const response = await axios.post(url + "/api/order/user-orders", {}, { headers: { token } })
    setData(response.data.data)
  }

  useEffect(() => {
    if (token) {
      fetchOrders()
    }
  }, [token])

  return (

    <div className="my-orders">
        <h2>My Orders</h2>
        <div className="my-orders-container">
            {data.map((order,index)=>{
                return(
                    <div className="my-order-page" key={order._id || index}>
                        <img src="Images/box.png" alt="" />
                        <p>{order.items.map((item,index)=>{

                            if (index === order.items.length-1) {
                                return item.name+ "X" +item.quantity  
                            }else{
                                return item.name+ "X" +item.quantity+ ","
                            }
                        })}</p>

                        <p>R{order.amount}.00</p>
                        <p>Items: {order.items.length}</p>
                        <p><span>&#x25cf;</span><b>{order.status}</b></p>
                        <button>Track Order</button>
                        

                    </div>
                )
            })}
        </div>

    </div>
  
  )
}

export default Orders
