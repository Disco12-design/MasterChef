import React, { useState, useEffect, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Skeleton from "@mui/material/Skeleton";
import { useCart } from "../Context/CartContext";
import { EmailContext } from "../Context/EmailContext";
import "./Navbar.css";

const NavbarSkeleton = () => (
  <div className="navbar">
    <div className="navbar-container">
      <Skeleton variant="rectangular" width={160} height={40} />
      <div className="skeleton-links">
        <Skeleton width={60} />
        <Skeleton width={60} />
        <Skeleton width={60} />
      </div>
      <div className="skeleton-right">
        <Skeleton variant="rectangular" width={90} height={36} />
        <Skeleton variant="circular" width={36} height={36} />
      </div>
    </div>
  </div>
);

const Navbar = ({ loading, setShowLogin }) => {
  if (loading) return <NavbarSkeleton />;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [animateBadge, setAnimateBadge] = useState(false);
  const [prevCartCount, setPrevCartCount] = useState(0);

  const { cartItems } = useCart();
  const { token, setToken } = useContext(EmailContext);
  const navigate = useNavigate();

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    if (totalCartItems > prevCartCount) {
      setAnimateBadge(true);
      const timer = setTimeout(() => setAnimateBadge(false), 500);
      return () => clearTimeout(timer);
    }
    setPrevCartCount(totalCartItems);
  }, [totalCartItems, prevCartCount]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };

  const handleCartClick = () => {
    if (!token) setShowLogin(true);
    else navigate("/cart");
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setShowProfileDropdown(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="logo-link" onClick={closeMenu}>
          <img src="Images/logo-food.png" alt="Logo" className="logo" />
        </NavLink>

        <button
          className={`hamburger ${isMenuOpen ? "open" : ""}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`navbar-menu ${isMenuOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/food-menu" onClick={closeMenu}>Menu</NavLink>
          <NavLink to="/recipes-home" onClick={closeMenu}>Recipes</NavLink>
          <NavLink to="/contact-us" onClick={closeMenu}>Contact</NavLink>

          {!token && (
            <button
              className="sign-in-button mobile-only"
              onClick={() => {
                setShowLogin(true);
                closeMenu();
              }}
            >
              Sign In
            </button>
          )}
        </div>

        <div className="navbar-right">
          {!token ? (
            <button
              className="sign-in-button desktop-only"
              onClick={() => setShowLogin(true)}
            >
              Sign In
            </button>
          ) : (
            <div className="profile-wrapper">
              <img
                src="Images/user.png"
                alt="Profile"
                className="profile-img"
                onClick={() =>
                  setShowProfileDropdown(!showProfileDropdown)
                }
              />
              {showProfileDropdown && (
                <div className="profile-dropdown">
                  <p onClick={() => navigate("/my-orders")}>My Orders</p>
                  <p onClick={logout}>Logout</p>
                </div>
              )}
            </div>
          )}

          <button className="cart-btn" onClick={handleCartClick}>
            <img src="Images/basket.png" alt="Cart" />
            {totalCartItems > 0 && (
              <span
                className={`cart-badge ${
                  animateBadge ? "animate" : ""
                }`}
              >
                {totalCartItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
