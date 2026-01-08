import React, { useEffect, useState } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";

  const List = ({url}) => {
  const [list, setList] = useState([]);

  const removeFood = async(foodId) => {
  const response = await axios.post(`${url}/api/food/remove`,{id:foodId});
  await fetchList();

  if(response.data.success){
    toast.success(response.data.message)
  }else{
    toast.error("Error when removing")
  }
  }

  const fetchList = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
      if (response.data.success) {
        setList(response.data.data);
      } else {
        toast.error("Error when fetching data");
      }
    } catch (error) {
      toast.error("Failed to fetch data");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="list">
      <div className="header">
        <h1>Food Management System</h1>
        <p>Manage your restaurant menu with ease...</p>
        <img className="header-img"
           src="Images/foodadmin.jpg"
          alt="Food"
        />
      </div>

      <div className="food-list">
        <div className="food-list-header">
          <span>Image</span>
          <span>Name</span>
          <span>Category</span>
          <span>Description</span>
          <span>Price</span>
          <span>Actions</span>
        </div>

        {list.map((item, index) => (
          <div key={index} className="food-item">
            <img src={`${url}/images/${item.image}`} alt={item.name} />
            <span>{item.name}</span>
            <span className="category">{item.category}</span>
            <span>{item.description}</span>
            <span>R{item.price.toFixed(2)}</span>
            <div className="actions">
              <button onClick={()=>removeFood(item._id)} className="delete">
                <img src="Images/recycle-bin.png" alt="" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
