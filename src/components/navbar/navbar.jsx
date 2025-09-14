import React from 'react';
import './navbar.css'; // Don't forget to import the CSS file

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left Section: Logo */}
      <div className="navbar-left">
        <a href="/" className="navbar-logo">
          YourLogo
        </a>
      </div>

      {/* Middle Section: Navigation Links */}
      <div className="navbar-mid">
        <a href="#about" className="nav-link">
          About
        </a>
        <a href="#contact" className="nav-link">
          Contact
        </a>
        {/* --- ADD THIS NEW LINK --- */}
        <a href="#mood-tracker" className="nav-link">
          Mood Tracker
        </a>
      </div>

      {/* Right Section: User Actions */}
      <div className="navbar-right">
        <a href="/register" className="nav-button register-btn">
          Register
        </a>
        <a href="/login" className="nav-button login-btn">
          Login
        </a>
      </div>
    </nav>
  );
};

export default Navbar;