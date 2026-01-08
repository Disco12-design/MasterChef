import React, { useEffect, useState } from 'react';
import axios from "axios";
import './ContactList.css';
import { toast } from 'react-toastify';

const ContactList = ({ url }) => {
  const [contactList, setContactList] = useState([]);

  const removeContact = async (contactId) => {
    try {
      const response = await axios.post(`${url}/api/contact/remove`, { id: contactId });
      await fetchContactList();

      if (response.data.success) {
        toast.success(response.data.message);
      } else {
        toast.error("Error when removing");
      }
    } catch (error) {
      toast.error("Failed to remove contact");
      console.error(error);
    }
  };

  const fetchContactList = async () => {
    try {
      const response = await axios.get(`${url}/api/contact/list`);
      if (response.data.success) {
        setContactList(response.data.data);
      } else {
        toast.error("Error when fetching data");
      }
    } catch (error) {
      toast.error("Failed to fetch data");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchContactList();
  }, []);

  return (
    <div className="contact-list-page">
      <div className="contact-list">
        <h1>Manage Your Contact Info</h1>
        <img
          className="header-img"
          src="Images/foodadmin.jpg"
          alt="Food"
        />
        <div className="contact-us-heading">
          <h2>Contact today....</h2>
        </div>
      </div>

      <table className="contact-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Title</th>
            <th>Best Dish</th>
            <th>Contact</th>
            <th>Location</th>
            <th>Rate</th>
            <th>Bio</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contactList.map((contact, index) => (
            <tr key={index}>
              <td>
                <img
                  src={`${url}/images/${contact.image}`}
                  alt={contact.title}
                  className="recipe-thumb"
                />
              </td>
              <td>{contact.name}</td>
              <td>{contact.title}</td>
              <td>{contact.bestDish}</td>
              <td>{contact.contact}</td>
              <td>{contact.location}</td>
              <td>{contact.rate}</td>
              <td>{contact.boi}</td>
              <td>
                <button onClick={() => removeContact(contact._id)} className="delete">
                  <img src="Images/recycle-bin.png" alt="Delete" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContactList;
