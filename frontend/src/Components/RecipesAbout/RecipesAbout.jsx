import React from 'react'
import "./RecipesAbout.css";


const RecipesAbout = () => {
  return (
    <div className="recipes-about">
      <div className="recipes-about-container">
        <div className="recipes-about-row">
          <div className="recipes-about-col-left">
            <div className="recipes-about-image-grid">
              <div className="recipes-about-image-col-right">
                <img className="recipes-about-image-main" src="Images/dish1.jpg" alt="Recipe" />
                <img className="recipes-about-image-small" src="Images/dish2.jpg" alt="Recipe" />
              </div>
              <div className="recipes-about-image-col-left">
                <img className="recipes-about-image-small" src="Images/dish3.jpg" alt="Recipe" />
                <img className="recipes-about-image-main" src="Images/dish4.jpg" alt="Recipe" />
              </div>
            </div>
          </div>
          <div className="recipes-about-col-right">
            <div className="recipes-about-section-title">
              <p className="recipes-about-subtitle">About Us</p>
              <h1 className="recipes-about-title">The success history of our Recipes in 25 years</h1>
            </div>
            <div className="recipes-about-feature">
              <div className="recipes-about-feature-image">
                <img src="Images/dish5.jpg" alt="Recipe" />
              </div>
              <div className="recipes-about-feature-content">
                <h5>Our dishes are some of the most popular in the world</h5>
                <p>Our recipes have been passed down through generations, perfected over time to bring you authentic flavors.</p>
              </div>
            </div>
            <div className="recipes-about-divider"></div>
            <div className="recipes-about-feature">
              <div className="recipes-about-feature-content">
                <h5>Daily home cooking is good for your health and soul</h5>
                <p>Preparing meals at home with our recipes brings families together and creates lasting memories around the dining table.</p>
              </div>
              <div className="recipes-about-feature-image">
                <img src="Images/dish6.jpg" alt="Recipe" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecipesAbout