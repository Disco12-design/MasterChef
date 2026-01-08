import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <div className="footer-wrapper">
      <div className="footer-container">
        <div className="footer-row">
          
          {/* Brand & Social Icons */}
          <div className="footer-col">
            <div className="footer-item">
              <h1 className="footer-brand">
                Master<span className="footer-brand-highlight">Chef</span>
              </h1>
              <p className="footer-desc">
                There cursus massa at urnaaculis estieSed aliquamellus vitae ultrs condmentum leo
                massamollis its estiegittis miristum.
              </p>
            
            </div>
          </div>

          {/* Special Facilities */}
          <div className="footer-col">
            <div className="footer-item">
              <h4 className="footer-title">Special Facilities</h4>
              <div className="footer-links">
                <a className="footer-link" href="#"><i className="fa fa-check"></i> Cheese Burger</a>
                <a className="footer-link" href="#"><i className="fa fa-check"></i> Sandwich</a>
                <a className="footer-link" href="#"><i className="fa fa-check"></i> Panner Burger</a>
                <a className="footer-link" href="#"><i className="fa fa-check"></i> Special Sweets</a>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="footer-col">
            <div className="footer-item">
              <h4 className="footer-title">Contact Us</h4>
              <div className="footer-contact">
                <p><i className=" fa-map-marker-alt"><img src="Images/location.png" alt="" /></i> 123 Street, New York, USA</p>
                <p><i className="fa-phone-alt"><img src="Images/phone-call.png" alt="" /></i> (+012) 3456 7890 123</p>
                <p><i className="fa-envelope"><img src="Images/mail.png" alt="" /></i> info@example.com</p>
                <p><i className="clock"><img src="Images/clock.png" alt="" /></i> 26/7 Hours Service</p>
              </div>
            </div>
          </div>

          {/* Social Gallery */}
          <div className="footer-col">
            <div className="footer-item">
              <h4 className="footer-title">My favorite </h4>
              <div className="footer-gallery">
                  <div className="footer-gallery-img">
                    <img src="Images/kota.jpeg" alt="" />
                    <img src="Images/pizza.jpg" alt="" />
                    <img src="Images/salad2.jpg" alt="" />
                    
                  </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Footer;
