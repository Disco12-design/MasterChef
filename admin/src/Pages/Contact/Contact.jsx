import React, { useState } from 'react'
import './Contact.css'
import axios from 'axios'
import { toast } from 'react-toastify'

const Contact = ({ url }) => {
  const [image, setImage] = useState(null)
  const [data, setData] = useState({
    name: '',
    title: '',
    bestDish: '',
    contact: '',
    location: '',
    rate: '',
    boi: '',
  })

  const onChangeHandler = (event) => {
    const { name, value } = event.target
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      const formData = new FormData()
      formData.append('name', data.name)
      formData.append('title', data.title)
      
      // Convert comma-separated string to array
      const dishesArray = data.bestDish
        .split(',')
        .map(dish => dish.trim())
        .filter(dish => dish !== '') /
      
      formData.append('bestDish', JSON.stringify(dishesArray))
      
      formData.append('contact', data.contact)
      formData.append('location', data.location)
      formData.append('rate', data.rate)
      formData.append('boi', data.boi)
      formData.append('image', image)
      
      const response = await axios.post(`${url}/api/contact/add`, formData)

      if (response.data.success) {
        toast.success('Contact info added successfully!')

        setData({
          name: '',
          title: '',
          bestDish: '',
          contact: '',
          location: '',
          rate: '',
          boi: '',
        })
        setImage(false)
      } else {
        toast.error("Something went wrong when adding contact ")
      }
    } catch (err) {
      toast.error('Failed to add contact info.')
    }
  }

  return (
    <div className="add-contact">
      <form className="add-contact-form" onSubmit={onSubmitHandler}>
        <div className="add-contact-upload">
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
                  alt="Upload icon"
                  className="upload-icon"
                />
                <span>Click to choose image</span>
              </>
            )}
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            required
          />
        </div>

        <div className="add-contact-name">
          <p>Chef Name</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name="name"
            placeholder="Type chef"
            required
          />
        </div>

        <div className="add-contact-title">
          <p>Title</p>
          <input
            onChange={onChangeHandler}
            value={data.title}
            type="text"
            name="title"
            placeholder="Type title"
          />
        </div>

        <div className="add-contact-dish">
          <h2>Best Dishes</h2>
          <p>Choose 3 of your best (separate with commas)</p>
          <input
            onChange={onChangeHandler}
            value={data.bestDish}
            type="text"
            name="bestDish"
            placeholder="e.g., Pasta Carbonara, Grilled Salmon, Tiramisu"
          />
        </div>

        <div className="add-contact-contactInfo">
          <div className="add-contact-title-page">
            <p>Contact Info</p>
            <input
              onChange={onChangeHandler}
              value={data.contact}
              type="text"
              name="contact"
              placeholder="Type contact"
            />
          </div>

          <div className="add-contact-title-page">
            <p>Location</p>
            <input
              onChange={onChangeHandler}
              value={data.location}
              type="text"
              name="location"
              placeholder="Type Location"
            />
          </div>

          <div className="add-contact-title-page">
            <p>Rate Per Hour</p>
            <input
              onChange={onChangeHandler}
              value={data.rate}
              type="number"
              name="rate"
              placeholder="R"
            />
          </div>
        </div>

        <div className="add-contact-bio">
          <p>Describe your style for us</p>
          <textarea
            onChange={onChangeHandler}
            value={data.boi}
            name="boi"
            placeholder="Write something about your style..."
          />
        </div>

        <button type="submit" className="add-to-contact">
          Add contact Info
        </button>
      </form>
    </div>
  )
}

export default Contact