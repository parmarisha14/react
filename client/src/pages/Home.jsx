import React from "react";
import "./Navbar";
const Home = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Pure Water, Pure Life</h1>
        <p>
          Premium water supply solutions for your home and business. Clean, safe,
          and reliable water delivery service you can trust.
        </p>
        <button className="cta-button">Explore Services</button>

        <div className="hero-features mt-4">
          <div className="hero-feature">
            <span className="hero-feature-icon">🚚</span>
            <span>24/7 Delivery</span>
          </div>
          <div className="hero-feature">
            <span className="hero-feature-icon">🏆</span>
            <span>Premium Quality</span>
          </div>
          <div className="hero-feature">
            <span className="hero-feature-icon">📱</span>
            <span>Smart Tracking</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
