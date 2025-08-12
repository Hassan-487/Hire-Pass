// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../Vector.svg'; // adjust path if needed
import './navbar.css'; // for styling

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <img src={logo} alt="Logo" />
      </Link>
      <p className="navbar-text">Recruit Elite Remote Developers!</p>
    </nav>
  );
};

export default Navbar;
