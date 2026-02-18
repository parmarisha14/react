import React, { useState } from "react";
import "./Navbar";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = e => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert(`Message sent!\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
    setFormData({name:'', email:'', message:''});
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        {/* Left Section: Company Info */}
        <div className="contact-info">
          <h2>Contact Info</h2>
          <p><strong>Address:</strong> 123 AquaFlow Street, Navsari, India</p>
          <p><strong>Email:</strong> info@aquaflow.com</p>
          <p><strong>Email:</strong> support@aquaflow.com</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
        </div>

        
        <div className="contact-card">
          <h2>Contact Us</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input 
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <label>Name</label>
            </div>
            <div className="form-group">
              <input 
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label>Email</label>
            </div>
            <div className="form-group">
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <label>Message</label>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
