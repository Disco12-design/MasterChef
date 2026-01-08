import React, { useContext } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Sidebar from './Components/Sidebar/Sidebar'
import List from './Pages/List/List'
import Order from './Pages/Orders/Order'
import Add from './Pages/Add/Add'
import { ToastContainer } from 'react-toastify';
import Recipes from './Pages/Recipe/Recipes'
import Contact from './Pages/Contact/Contact'
import RecipeList from './Pages/RecipeList/RecipeList'
import ContactList from './Pages/ContactList/ContactList'
import Dashboard from './Components/Dashboard/Dashboard'
import Login from './Pages/login/login'
import { AdminContext } from './Context/AdminContext'

const App = () => {

  const url = "https://masterchef-backend-ld1h.onrender.com";
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  

  return (
    <div>
      <ToastContainer/>

      {!isLoginPage && <Navbar />}
      {!isLoginPage && <hr />}

      <div className="app-content">
        {!isLoginPage && <Sidebar />}

        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard url={url} />} />
          <Route path="/add" element={<Add url={url} />} />
          <Route path="/list" element={<List url={url} />} />
          <Route path="/order" element={<Order url={url} />} />
          <Route path="/recipe" element={<Recipes url={url} />} />
          <Route path="/recipe-list" element={<RecipeList url={url} />} />
          <Route path="/contact" element={<Contact url={url} />} />
          <Route path="/contact-list" element={<ContactList url={url} />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
