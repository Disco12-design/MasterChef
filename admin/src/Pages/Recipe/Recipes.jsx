import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './Recipes.css';

const Recipes = ({ url }) => {
  const [image, setImage] = useState(false);

  const [data, setData] = useState({
    title: "",
    author: "",
    location: "",
    date: "",
    time: "",
    description: "",
    ingredients: "",
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("author", data.author);
      formData.append("location", data.location);
      formData.append("date", data.date);
      formData.append("time", data.time);
      formData.append("description", data.description);
      formData.append("ingredients", data.ingredients);
      formData.append("image", image);

      const response = await axios.post(`${url}/api/recipe/add`, formData);

      if (response.data.success) {
        toast.success("Recipe added successfully!");
        setData({
          title: "",
          author: "",
          location: "",
          date: "",
          time: "",
          description: "",
          ingredients: "",
        });
        setImage(false);
      } else {
        toast.error("Something went wrong, please try again.");
      }
    } catch (error) {
      toast.error("Error submitting recipe");
    }
  };

  return (
    <div className="add-recipe">
      <form className="add-recipe-col" onSubmit={onSubmitHandler}>
        
        {/* Image Upload */}
        <div className="add-img-upload flex-col">
          <p>Upload Image</p>
          <label htmlFor="image">
            {image ? (
              <img
                src={URL.createObjectURL(image)}
                alt="Preview"
                className="preview-img"
              />
            ) : (
              <>
                <img
                  src="Images/cloud-computing.png"
                  alt="Upload"
                  className="upload-icon"
                />
                <span>Click to choose image</span>
              </>
            )}
          </label>
          <input
            type="file"
            id="image"
            required
            onChange={(e) => setImage(e.target.files[0])}
            style={{ display: 'none' }}
          />
        </div>

        {/* Recipe Name */}
        <div className="add-recipe-name flex-col">
          <p>Product Name</p>
          <input
            onChange={onChangeHandler}
            value={data.title}
            type="text"
            name="title"
            placeholder="Type here"
            required
          />
        </div>

        {/* Author */}
        <div className="add-recipe-name flex-col">
          <p>Author</p>
          <input
            onChange={onChangeHandler}
            value={data.author}
            type="text"
            name="author"
            placeholder="Type author name"
            required
          />
        </div>

        {/* Description */}
        <div className="add-recipe-description">
          <p>Product Description</p>
          <textarea
            onChange={onChangeHandler}
            value={data.description}
            name="description"
            placeholder="Type description"
            required
          />
        </div>

        {/* location */}
        <div className="add-recipe-category">
          <p>Location</p>
          <input
            onChange={onChangeHandler}
            value={data.location}
            type="text"
            name="location"
            placeholder="Type here"
            required
          />
        </div>

        {/* Time & Date */}
        <div className="add-recipe-time-stem">
          <p>Time & Date</p>
          <input
            onChange={onChangeHandler}
            value={data.date}
             type="datetime-local"
            name="date"
            placeholder="Select Date And Time"
            required
          />
          <input
            onChange={onChangeHandler}
            value={data.time}
            type="text"
            name="time"
            placeholder="Type time taken to make"
            required
          />
        </div>

        {/* Ingredients */}
        <div className="add-recipe-ingredients">
          <p>Ingredients</p>
          <textarea
            onChange={onChangeHandler}
            value={data.ingredients}
            name="ingredients"
            placeholder="Type ingredients"
            required
          />
        </div>

        {/* Submit */}
        <button type="submit" className="add-btn-recipe">
          Add Recipe to Menu
        </button>
      </form>
    </div>
  );
};

export default Recipes;
