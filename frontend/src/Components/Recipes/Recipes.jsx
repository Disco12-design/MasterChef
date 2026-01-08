import React from 'react';
import { useNavigate } from 'react-router-dom';
import "./Recipes.css";

const Recipes = () => {

    const navigate = useNavigate();
  
  return (
    <div className="recipes-wrapper">
      <div className="recipes-container">
        <div className="recipes-grid">
          <div className="recipes-images">
            <div className="image-row">
              <img src="Images/recipes1.jpg" alt="Logo" className="logos right" />
              <img src="Images/recipes2.jpg" alt="Logo" className="logos left" />
            </div>
            <div className="image-row right">
              <img src="Images/recipes3.jpg" alt="Logo" className="logos top" />
              <img src="Images/recipes4.jpg" alt="Logo" className="logos bottom" />
            </div>
          </div>

          <div className="recipes-text">
            <h5 className="recipes-subtitle">Recipes for Inspiration</h5>
            <h1 className="recipes-title">
              Discover <i className="fa fa-utensils text-primary me-2"></i>New Ideas
            </h1>
            <p>
              Get inspired with unique and delicious recipes. Whether you're cooking for yourself or a full table, we've
              got ideas to spark your creativity.
            </p>
            <p>
              Our handpicked selections are all about flavor and simplicity. Explore combinations you might not expect
              but will absolutely enjoy.
            </p>

            <div className="recipes-stats">
              <div className="stat-box">
                <h1 className="stat-number">15</h1>
                <div>
                  <p className="stat-label">Years of</p>
                  <h5 className="stat-title">Cooking Passion</h5>
                </div>
              </div>
              <div className="stat-box">
                <h1 className="stat-number">10+</h1>
                <div>
                  <h5 className="stat-title">Recipe Ideas</h5>
                </div>
              </div>
            </div>

            <button className="recipes-button"  onClick={() => {
          navigate('/recipes-home');
          window.scrollTo(0, 0);
        }}>
              Explore More
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recipes;
