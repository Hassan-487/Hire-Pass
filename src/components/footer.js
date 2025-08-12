// src/components/Footer.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; 2024 Venrup. All rights reserved.</p>
      <div className="footer-links">
        <NavLink to="/">Term</NavLink>
        <NavLink to="/">Privacy</NavLink>
        <NavLink to="/">Cookies</NavLink>
      </div>
    </footer>
  );
};

export default Footer;
