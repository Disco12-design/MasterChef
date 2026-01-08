import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { EmailContext } from "../../Context/EmailContext";
import "./FoodMenu.css"

const FoodDisplay = () => {
  const navigate = useNavigate();
  const { cartItems, addToCart, removeFromCart } = useCart();
  const { food_list, url } = useContext(EmailContext);

  const [filteredDishes, setFilteredDishes] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");

  
  useEffect(() => {
    if (food_list && Array.isArray(food_list)) {
      setFilteredDishes(food_list);
    }
  }, [food_list]);


  const filterByType = (category) => {
    setActiveCategory(category || "all");
    if (category) {
      const filtered = food_list.filter((item) => item.category === category);
      setFilteredDishes(filtered);
    } else {
      setFilteredDishes(food_list);
    }
  };


  const getQuantity = (id) => {
    const item = cartItems.find((cartItem) => cartItem._id === id);
    return item ? item.quantity : 0;
  };

  const formatCategoryName = (category) =>
    category
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  return (
    <div className="culinary-gallery">
      <div className="flavor-nav">
        <h2 className="gallery-title">
          Our <span className="highlight">Delicious</span> Creations
        </h2>
        <p className="gallery-subtitle">
          Handcrafted with passion, served with love
        </p>

        <div className="category-ribbon">
          <button
            className={`category-pill ${activeCategory === "all" ? "active-pill" : ""}`}
            onClick={() => filterByType()}
          >
            All Dishes
          </button>

          {[...new Set(food_list.map((item) => item.category))].map((category) => (
            <button
              key={category}
              className={`category-pill ${activeCategory === category ? "active-pill" : ""}`}
              onClick={() => filterByType(category)}
            >
              {formatCategoryName(category)}
            </button>
          ))}
        </div>
      </div>

      <div className="dish-mosaic">
        {filteredDishes.map(({ _id, name, image, description, price }) => {
          const quantity = getQuantity(_id);

          return (
            <div className="gourmet-card" key={_id}>
              <div className="dish-frame">
                <img className="dish-art" src={`${url}/images/${image}`} alt={name} />
                <div className="price-badge">R{price}</div>

                <div
                  className="quantity-modifier"
                  onClick={(e) => e.stopPropagation()}
                >
                  {!quantity ? (
                    <button
                      className="add-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart({ _id, name, image, description, price });
                      }}
                    >
                      <span>+</span>
                    </button>
                  ) : (
                    <div className="quantity-selector">
                      <button
                        className="quantity-btn minus"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromCart(_id);
                        }}
                      >
                        -
                      </button>
                      <span className="quantity-display">{quantity}</span>
                      <button
                        className="quantity-btn plus"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart({ _id, name, image, description, price });
                        }}
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="dish-caption">
                <h3 className="dish-name">{name}</h3>
                <p className="dish-story">{description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {filteredDishes.length === 0 && (
        <div className="empty-state">
          <img
            src="Images/empty-plate.png"
            alt="Empty plate"
            className="empty-icon"
          />
          <h3>No dishes in this category yet</h3>
          <p>Our chefs are preparing something special!</p>
          <button className="reset-filter" onClick={() => filterByType()}>
            Show All Dishes
          </button>
        </div>
      )}
    </div>
  );
};

export default FoodDisplay;
