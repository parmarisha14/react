import React from "react";
import { Link } from "react-router-dom";
import "../assets/css/style.css"; // ✅ import same CSS to share styles

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top glass-navbar">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3 text-white" to="/">
          💧 AquaFlow
        </Link>
        <ul className="navbar-nav ms-auto d-flex flex-row gap-3">
          <li className="nav-item">
            <Link className="nav-link text-white" to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/about">About</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/contact">Contact</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/login">Login</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/register">Register</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
