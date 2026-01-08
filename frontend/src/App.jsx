import React, { useState } from 'react'; 
import Navbar from './Components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home/Home';
import Cart from './Pages/Cart/Cart';
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder';
import Footer from './Components/Footer/Footer';
import LoginPopup from './Components/LoginPopup/LoginPopup';
import FoodMenu from './Pages/FoodMenu/FoodMenu';
import RecipesList from './Pages/RecipesMenu/RecipesList';
import ContactUs from './Pages/ContactUs/ContactUs';
import Verify from './Verify/Verify';
import Orders from './Pages/Orders/Orders';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <div className="app">
        {/* Show Navbar only if login popup is NOT active */}
        {!showLogin && <Navbar setShowLogin={setShowLogin} />}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/food-menu" element={<FoodMenu />} />
          <Route path="/recipes-home" element={<RecipesList />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/verify" element={<Verify/>} />
          <Route path="/my-orders" element={<Orders/>} />




        </Routes>

        {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      </div>
      {!showLogin && <Footer />}
    </>
  );
};

export default App;
