import React from 'react'
import './Sidebar.css'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-options">
        <NavLink to='/add' className="sidebar-option">
          <img src="Images/food-and-restaurant.png" alt="" />
          <p>Add Food</p>
        </NavLink>
        <NavLink to='list' className="sidebar-option">
          <img src="Images/to-do-list.png" alt="" />
          <p>List Items</p>
        </NavLink>
        <NavLink to='order' className="sidebar-option">
          <img src="Images/order-delivery.png" alt="" />
          <p>Orders</p>
        </NavLink>
        <NavLink to='/recipe' className="sidebar-option">
          <img src="Images/recipe (1).png" alt="" />
          <p>Add Recipes</p>
        </NavLink>
        <NavLink to='recipe-list' className="sidebar-option">
          <img src="Images/recipe.png" alt="" />
          <p>List Recipes</p>
        </NavLink>
        <NavLink to='/contact' className="sidebar-option">
          <img src="Images/avatar.png" alt="" />
          <p>Add Contact</p>
        </NavLink>
        <NavLink to='/contact-list' className="sidebar-option">
          <img src="Images/contact-list.png" alt="" />
          <p>List Contact</p>
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar
