import { useContext, useState } from 'react';
import { EmailContext } from "../../Context/EmailContext";
import "./RecipesPage.css";

const RecipesPage = () => {
  const { recipe_list,url } = useContext(EmailContext); 
  const [expandedRecipe, setExpandedRecipe] = useState(null);

  const toggleIngredients = (recipeId) => {
    setExpandedRecipe(prevId => (prevId === recipeId ? null : recipeId));
  };

  const handleImageError = (e) => {
    e.target.src = 'Images/placeholder-recipe.jpg';
    e.target.alt = 'Placeholder image for recipe';
  };

  return (
    <div className="recipes-page">
      <div className="recipe-container">
        <div className="section-header">
          <p>Food Blog</p>
          <h2>Latest Recipes</h2>
        </div>
        <div className="recipes-grid">
          {recipe_list.map((recipe) => (
            <article className="recipe-card" key={recipe._id}>
              <div className="recipe-img">
                <img 
                  src={url+"/images/" +recipe.image} 
                  alt={`${recipe.title} by ${recipe.author}`}
                  onError={handleImageError}
                  loading="lazy"
                />
              </div>
              <div className="recipe-content">
                <h2 className="recipe-title">{recipe.title}</h2>
                <div className="recipe-meta">
                  <span aria-label={`Author: ${recipe.author}`}>
                    <i className="recipe-chef" aria-hidden="true">
                      <img src="Images/chef-hat.png" alt="" />
                    </i> 
                    {recipe.author}
                  </span>
                  <span aria-label={`Category: ${recipe.location}`}>
                    <i className="recipe-dish" aria-hidden="true">
                      <img src="Images/dish.png" alt="" />
                    </i> 
                    {recipe.category}
                  </span>
                  <span aria-label={`Date published: ${recipe.date}`}>
                    <i className="recipe-book" aria-hidden="true">
                      <img src="Images/recipe-book.png" alt="" />
                    </i> 
                    {recipe.date}
                  </span>
                  <span aria-label={`Preparation time: ${recipe.time}`}>
                    <i className="recipe-clock" aria-hidden="true">
                      <img src="Images/clock-1.png" alt="" />
                    </i> 
                    {recipe.time}
                  </span>
                </div>
                <div className="recipe-text">
                  <p>{recipe.description}</p>
                  <button
                    className="ingredients-toggle"
                    onClick={() => toggleIngredients(recipe.id)}
                    aria-expanded={expandedRecipe === recipe.id}
                    aria-controls={`ingredients-${recipe.id}`}
                  >
                    {expandedRecipe === recipe.id ? "Hide Ingredients" : "Show Ingredients"}
                  </button>
                  {expandedRecipe === recipe.id && (
                    <div 
                      id={`ingredients-${recipe.id}`}
                      className="ingredients-list"
                    >
                      <h3>Ingredients:</h3>
                      <ul>
                        {recipe.ingredients.map((ingredient, index) => (
                          <li key={index}>{ingredient}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipesPage;
