import React from "react";
import "../assets/css/about.css";
import "./Navbar";
const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">

      
        <div className="about-image-wrapper">
          <span className="about-badge">Since 2005</span>
          <img
            src="https://img.freepik.com/free-photo/fresh-water-pouring-glass_144627-13816.jpg?semt=ais_hybrid"
            alt="Mineral Water Supply"
            className="about-image"
          />
        </div>

        
        <div className="about-content">
          <h4 className="about-subtitle">About Our Company</h4>
          <h2 className="about-title">
            We Provide Pure & Fresh Mineral Water
          </h2>
          <p className="about-text">
            At AquaFlow, we deliver clean, safe, and high-quality mineral water
            to homes, offices, and industries. Our focus is on providing healthy
            hydration with modern purification technology and a reliable delivery
            network across cities.
          </p>

      
          <div className="about-features">
            <div className="feature-box">
              <div className="feature-icon">💧</div>
              <div>
                <h5 className="feature-title">Satisfied Customers</h5>
                <p className="feature-desc">
                  We ensure customer satisfaction with pure and safe water
                  supply every day.
                </p>
              </div>
            </div>

            <div className="feature-box">
              <div className="feature-icon">🏆</div>
              <div>
                <h5 className="feature-title">Standard Products</h5>
                <p className="feature-desc">
                  Our water meets all BIS and WHO quality standards for purity
                  and mineral content.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
