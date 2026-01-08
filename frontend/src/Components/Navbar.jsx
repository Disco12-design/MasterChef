import React, { useState, useEffect, useContext } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { EmailContext } from "../Context/EmailContext";
import "./Navbar.css";

const Navbar = ({ setShowLogin }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const [animateBadge, setAnimateBadge] = useState(false);
  const [prevCartCount, setPrevCartCount] = useState(0);
  const { token, setToken } = useContext(EmailContext);
  const navigate = useNavigate();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setShowProfileDropdown(false);
    navigate("/");
  };

  const handleOrdersClick = () => {
    navigate("/my-orders");
    setShowProfileDropdown(false);
  };

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Animate badge when cart changes
  useEffect(() => {
    if (totalCartItems > prevCartCount) {
      setAnimateBadge(true);
      const timer = setTimeout(() => setAnimateBadge(false), 500);
      return () => clearTimeout(timer);
    }
    setPrevCartCount(totalCartItems);
  }, [totalCartItems, prevCartCount]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleProfileDropdown = () =>
    setShowProfileDropdown(!showProfileDropdown);

  const handleCartClick = (e) => {
    e.preventDefault();
    if (!token) {
      // If not logged in, show login modal instead
      setShowLogin(true);
    } else {
      navigate("/cart");
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Left: Logo */}
        <div className="navbar-left">
          <NavLink to="/" className="logo-link">
            <img src="Images/logo-food.png" alt="Logo" className="logo" />
          </NavLink>
        </div>

        {/* Hamburger icon */}
        <button
          className={`hamburger ${isMenuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label="Menu"
          aria-expanded={isMenuOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* Navigation links */}
        <div className={`navbar-menu ${isMenuOpen ? "active" : ""}`}>
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                end
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/food-Menu"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Menu
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/recipes-home"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Recipes
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact-us"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Us
              </NavLink>
            </li>

            {!token && (
              <li className="mobile-signin">
                <button
                  className="sign-in-button"
                  onClick={() => {
                    setShowLogin(true);
                    setIsMenuOpen(false);
                  }}
                >
                  Sign In
                </button>
              </li>
            )}
          </ul>
        </div>

        {/* Right side */}
        <div className="navbar-right">
          {!token ? (
            <button
              className="sign-in-button desktop-only"
              onClick={() => setShowLogin(true)}
            >
              Sign In
            </button>
          ) : (
            <div className="navbar-profile">
              <img
                src="Images/user.png"
                alt="Profile"
                className="profile-img no-hover"
                onClick={toggleProfileDropdown}
              />
              {showProfileDropdown && (
                <ul className="nav-profile-dropdown no-hover">
                  <li onClick={handleOrdersClick}>
                    <img src="Images/shopping-bag.png" alt="" />
                    <p>Orders</p>
                  </li>
                  <hr />
                  <li onClick={logout}>
                    <img src="Images/logout.png" alt="" />
                    <p>Logout</p>
                  </li>
                </ul>
              )}
            </div>
          )}

          {/* Cart icon (requires login) */}
          <div className="cart-icon-wrapper">
            <button
              className="icon-button"
              aria-label="Cart"
              onClick={handleCartClick}
            >
              <img src="Images/basket.png" alt="Basket" className="nav-icon" />
              {totalCartItems > 0 && (
                <span
                  className={`cart-badge ${animateBadge ? "animate" : ""}`}
                >
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
