import React from 'react';
import { Link } from 'react-router-dom';
import { Car } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar glass">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <Car className="text-primary" size={32} />
          <span className="text-gradient">Aslam Autos</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <a href="#new-cars" className="nav-link">New Cars</a>
          <a href="#used-cars" className="nav-link">Used Cars</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
