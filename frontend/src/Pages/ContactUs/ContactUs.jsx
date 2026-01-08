import React, { useState, useContext } from 'react';
import './ContactUs.css';
import { EmailContext } from '../../Context/EmailContext';

const ContactUs = () => {
  
  const { contact_list, url } = useContext(EmailContext);
  const [expandedChefId, setExpandedChefId] = useState(null);


  const toggleDetails = (chefId) => {
    setExpandedChefId(expandedChefId === chefId ? null : chefId);
  };

  const handleContact = (chefName, chefContact) => {
    alert(`Calling ${chefName} at ${chefContact}`);
  };

  return (
    <div className="chef-contact-page">
      <header className="page-header">
        <h1>Our Culinary Artists</h1>
        <p>Tap the button to view chef details and contact options</p>
      </header>

      <div className="chef-gallery">
        {contact_list.map((chef) => {
          const isExpanded = expandedChefId === chef._id;

          return (
            <div
              key={chef._id}
              className={`chef-card ${isExpanded ? 'expanded' : ''}`}
              style={{ '--accent-color': chef.color || '#ffa500' }}
            >
              <div
                className="chef-image"
                style={{
                  backgroundImage: `url(${url + "/images/" + chef.image})`,
                }}
              ></div>

              <div className="chef-content">
                <div className="chef-basic-info">
                  <h2>{chef.name}</h2>
                  <p className="chef-title">{chef.title}</p>
                  <div className="rate-bubble">R{chef.rate} </div>

                  <button
                    className="view-details-btn"
                    onClick={() => toggleDetails(chef._id)}
                  >
                    {isExpanded ? 'Hide Details' : 'View Details'}
                  </button>
                </div>

                {isExpanded && (
                  <div className="chef-details">
                    <div className="detail-section">
                      <h3>Signature Dishes</h3>
                      <ul>
                        {chef.bestDish && chef.bestDish.length > 0 ? (
                          chef.bestDish.map((dish, index) => (
                            <li key={`${chef._id}-${index}`}>{dish}</li> 
                          ))
                        ) : (
                          <li>No signature dishes listed</li>
                        )}
                      </ul>
                    </div>

                    <div className="detail-section">
                      <h3>Details</h3>
                      <p><span>📍Location:</span> {chef.location}</p>
                      <p><span>📞Phone No:</span> {chef.contact}</p>
                    </div>

                    <p className="chef-bio">{chef.boi}</p>

                    <button
                      className="contact-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleContact(chef.name, chef.contact);
                      }}
                    >
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ContactUs;
