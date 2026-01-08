import React, { useState, useEffect, useCallback } from 'react'
import './Dashboard.css'
import axios from 'axios'
import { toast } from 'react-toastify'

const Dashboard = ({ url }) => {

  const [contactList, setContactList] = useState([])
  const [recipeList, setRecipeList] = useState([])
  const [orders, setOrders] = useState([])
  const [foodList, setFoodList] = useState([])
  const [expanded, setExpanded] = useState({})

  const toggleExpand = (id, field) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] || {}),
        [field]: !(prev[id]?.[field]),
      },
    }));
  };

  // Fetch contacts
  const fetchContactList = async () => {
    try {
      const response = await axios.get(`${url}/api/contact/list`);

      if (response.data.success) {
        setContactList(response.data.data);
      } else {
        toast.error("Error when fetching contacts");
      }

    } catch (error) {
      toast.error("Failed to fetch contacts");
      console.error("API Error:", error);
    }
  };

  // Fetch recipes
  const fetchRecipeList = useCallback(async () => {
    try {
      const response = await axios.get(`${url}/api/recipe/list`);
      if (response.data.success) {
        setRecipeList(response.data.data);
      } else {
        toast.error("Error when fetching recipes");
      }
    } catch (error) {
      toast.error("Failed to fetch recipes");
      console.error(error);
    }
  }, [url]);

  // Fetch orders
  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(url + "/api/order/list");

      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error("Error fetching orders");
      }
    } catch (error) {
      toast.error("Failed to fetch orders");
      console.error(error);
    }
  };

  // Fetch food items
  const fetchFoodList = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
      if (response.data.success) {
        setFoodList(response.data.data);
      } else {
        toast.error("Error fetching food items");
      }
    } catch (error) {
      toast.error("Failed to fetch food items");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchContactList()
    fetchRecipeList()
    fetchAllOrders()
    fetchFoodList()
  }, [fetchRecipeList]);

  // Helper functions
  const truncateText = (text, limit) => {
    if (!text) return '';
    return text.length > limit ? text.substring(0, limit) + '...' : text;
  };

  const formatIngredients = (ingredients) => {
    if (!ingredients) return '';
    
    if (Array.isArray(ingredients)) {
      return ingredients.join(', ');
    }
    
    if (typeof ingredients === 'string') {
      return ingredients.replace(/\n+/g, ', ').replace(/,\s*,/g, ',');
    }
    
    return String(ingredients);
  };

  return (
    <div className="dashboard-page">
      
      
      <section className="dashboard-section">
        <div className="dashboard-header">
          <h1>Contact Overview</h1>
          <p>Total Contacts: {contactList.length}</p>
        </div>

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Title</th>
              <th>Best Dish</th>
              <th>Contact</th>
              <th>Location</th>
              <th>Rate</th>
            </tr>
          </thead>
          <tbody>
            {contactList.length > 0 ? (
              contactList.slice(0, 5).map((contact, index) => (
                <tr key={index}>
                  <td>
                    <img
                      src={`${url}/images/${contact.image}`}
                      alt={contact.title}
                      className="dashboard-thumbnail"
                    />
                  </td>
                  <td>{contact.name}</td>
                  <td>{contact.title}</td>
                  <td>{contact.bestDish}</td>
                  <td>{contact.contact}</td>
                  <td>{contact.location}</td>
                  <td>R{contact.rate}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center' }}>
                  No contacts found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {/* RECIPES SECTION */}
      <section className="dashboard-section">
        <div className="dashboard-header">
          <h1>Recipe Overview</h1>
          <p>Total Recipes: {recipeList.length}</p>
        </div>

        <div className="dashboard-recipe-list">
          {recipeList.slice(0, 5).map((recipe) => {
            const isDescExpanded = expanded[recipe._id]?.description || false;
            const isIngredientExpanded = expanded[recipe._id]?.ingredients || false;

            return (
              <div key={recipe._id} className="dashboard-recipe-card">
                <img
                  src={`${url}/images/${recipe.image}`}
                  alt={recipe.title}
                  className="dashboard-recipe-img"
                />
                <div className="dashboard-recipe-info">
                  <h3>{recipe.title}</h3>
                  <p><strong>Author:</strong> {recipe.author}</p>
                  <p><strong>Location:</strong> {recipe.location}</p>
                  <p><strong>Time:</strong> {recipe.time}</p>
                  
                  <div className="dashboard-recipe-desc">
                    <strong>Description:</strong>
                    <p>
                      {isDescExpanded
                        ? recipe.description
                        : truncateText(recipe.description, 100)}
                      {recipe.description && recipe.description.length > 100 && (
                        <button
                          onClick={() => toggleExpand(recipe._id, 'description')}
                          className="dashboard-show-more"
                        >
                          {isDescExpanded ? 'Show less' : 'Show more'}
                        </button>
                      )}
                    </p>
                  </div>

                  <div className="dashboard-recipe-ingredients">
                    <strong>Ingredients:</strong>
                    <p>
                      {isIngredientExpanded
                        ? formatIngredients(recipe.ingredients)
                        : truncateText(formatIngredients(recipe.ingredients), 100)}
                      {formatIngredients(recipe.ingredients).length > 100 && (
                        <button
                          onClick={() => toggleExpand(recipe._id, 'ingredients')}
                          className="dashboard-show-more"
                        >
                          {isIngredientExpanded ? 'Show less' : 'Show more'}
                        </button>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ORDERS SECTION */}
      <section className="dashboard-section">
        <div className="dashboard-header">
          <h1>Recent Orders</h1>
          <p>Total Orders: {orders.length}</p>
        </div>

        <div className="dashboard-orders-grid">
          {orders.slice(0, 6).map((order, index) => (
            <div key={index} className="dashboard-order-card">
              <div className="dashboard-order-items">
                <img src="Images/box.png" alt="box" className="dashboard-order-icon" />
                <p>
                  {order.items.map((item, itemIndex) => {
                    if (itemIndex === order.items.length - 1) {
                      return item.name + " X " + item.quantity;
                    } else {
                      return item.name + " X " + item.quantity + ", ";
                    }
                  })}
                </p>
              </div>

              <div className="dashboard-order-details">
                <p className="dashboard-order-customer">
                  {order.address.firstName + " " + order.address.lastName}
                </p>
                <p className="dashboard-order-address">{order.address.street}</p>
                <p className="dashboard-order-city">{order.address.city}</p>
                <p className="dashboard-order-phone">{order.address.phone}</p>
                <p className="dashboard-order-item-count">Items: {order.items.length}</p>
              </div>

              <div className="dashboard-order-footer">
                <p className="dashboard-order-amount">R {order.amount}</p>
                <span className={`dashboard-order-status status-${order.status.replace(/\s+/g, '-').toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

     
      <section className="dashboard-section">
        <div className="dashboard-header">
          <h1>Food Menu</h1>
          <p>Total Items: {foodList.length}</p>
        </div>

        <div className="dashboard-food-grid">
          {foodList.slice(0, 8).map((food, index) => (
            <div key={index} className="dashboard-food-card">
              <img
                src={`${url}/images/${food.image}`}
                alt={food.name}
                className="dashboard-food-img"
              />
              <div className="dashboard-food-info">
                <h3>{food.name}</h3>
                <p className="dashboard-food-category">{food.category}</p>
                <p className="dashboard-food-desc">{truncateText(food.description, 80)}</p>
                <p className="dashboard-food-price">R {food.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Dashboard;