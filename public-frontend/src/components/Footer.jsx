import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <div>
            <h3 className="text-gradient footer-title">Aslam Autos</h3>
            <p className="footer-text">Your trusted partner in finding the perfect vehicle.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="#new-cars">New Cars</a></li>
              <li><a href="#used-cars">Used Cars</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact Us</h4>
            <p>123 Auto Avenue</p>
            <p>Car City, CC 12345</p>
            <p>info@aslamautos.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Aslam Autos. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
