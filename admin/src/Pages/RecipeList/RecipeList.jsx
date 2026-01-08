import React, { useEffect, useState, useCallback } from 'react';
import './RecipeList.css';
import axios from 'axios';
import { toast } from 'react-toastify';

const RecipeList = ({ url }) => {
  const [recipeList, setRecipeList] = useState([]);
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (id, field) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] || {}),
        [field]: !(prev[id]?.[field]),
      },
    }));
  };

  const fetchRecipeList = useCallback(async () => {
    try {
      const response = await axios.get(`${url}/api/recipe/list`);
      if (response.data.success) {
        setRecipeList(response.data.data);
      } else {
        toast.error("Error when fetching data");
      }
    } catch (error) {
      toast.error("Failed to fetch data");
      console.error(error);
    }
  }, [url]);

  const removeRecipe = async (recipeId) => {
    try {
      const response = await axios.post(`${url}/api/recipe/remove`, { id: recipeId });

      if (response.data.success) {
        toast.success(response.data.message);
        await fetchRecipeList();
      } else {
        toast.error("Error when removing");
      }
    } catch (error) {
      toast.error("Failed to remove recipe");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRecipeList();
  }, [fetchRecipeList]);

  const truncateText = (text, limit) => {
    if (!text) return '';
    return text.length > limit ? text.substring(0, limit) + '...' : text;
  };

  const formatIngredients = (ingredients) => {
    if (!ingredients) return '';
    
    // If it's an array, join with commas
    if (Array.isArray(ingredients)) {
      return ingredients.join(', ');
    }
    
    // If it's a string with line breaks, replace them with commas
    if (typeof ingredients === 'string') {
      return ingredients.replace(/\n+/g, ', ').replace(/,\s*,/g, ',');
    }
    
    // Otherwise return as is
    return String(ingredients);
  };

  return (
    <div className="recipe-list">
      <div className="list-header">
        <h1>Recipe Page</h1>
        <p>Manage your recipe menu with ease...</p>

        <div className="recipe-top-side">
          <div className="recipe-top-list">
            <img className="recipe-img" src="Images/Bunny Chow Ingredients Preparation.png" alt="Recipe" />
            <p>Step 1</p>
          </div>
          <div className="recipe-top-list">
            <img className="recipe-img" src="Images/Bunny Chow Preparation in Focus.png" alt="Recipe" />
            <p>Step 2</p>
          </div>
          <div className="recipe-top-list">
            <img className="recipe-img" src="Images/ChatGPT Image Sep 20, 2025, 09_35_36 AM.png" alt="Recipe" />
            <p>Step 3</p>
          </div>
        </div>
      </div>

      <div className="recipe-list-page">
        <div className="recipe-list-header">
          <span>Images</span>
          <span>Title</span>
          <span>Author</span>
          <span>Location</span>
          <span>Date</span>
          <span>Description</span>
          <span>Time</span>
          <span>Ingredients</span>
          <span>Actions</span>
        </div>

        {recipeList.map((recipe) => {
          const isDescExpanded = expanded[recipe._id]?.description || false;
          const isIngrExpanded = expanded[recipe._id]?.ingredients || false;

          return (
            <div key={recipe._id} className="recipe-list-row">
              <span>
                <img
                  src={`${url}/images/${recipe.image}`}
                  alt={recipe.title}
                  className="recipe-thumb"
                />
              </span>
              <span>{recipe.title}</span>
              <span>{recipe.author}</span>
              <span>{recipe.location}</span>
              <span>{recipe.date}</span>

              <span className="description">
                {isDescExpanded
                  ? recipe.description
                  : truncateText(recipe.description, 60)}
                {recipe.description && recipe.description.length > 60 && (
                  <button
                    onClick={() => toggleExpand(recipe._id, 'description')}
                    className="show-more-btn"
                  >
                    {isDescExpanded ? 'Show less' : 'Show more'}
                  </button>
                )}
              </span>

              <span>{recipe.time}</span>

              <span className="ingredients">
                {isIngrExpanded
                  ? formatIngredients(recipe.ingredients)
                  : truncateText(formatIngredients(recipe.ingredients), 60)}
                {formatIngredients(recipe.ingredients).length > 60 && (
                  <button
                    onClick={() => toggleExpand(recipe._id, 'ingredients')}
                    className="show-more-btn"
                  >
                    {isIngrExpanded ? 'Show less' : 'Show more'}
                  </button>
                )}
              </span>

              <div className="actions">
                <button onClick={() => removeRecipe(recipe._id)} className="delete">
                  <img src="Images/recycle-bin.png" alt="Delete" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecipeList;