import React, { useState } from 'react';
import '../styles/Header.css';  

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <span className="logo-text">Raja <span className="highlight">Paints</span></span>
        </div>
        
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li className="nav-item"><a href="#home" className="nav-link" onClick={closeMenu}>Home </a></li>
          <li className="nav-item"><a href="#about" className="nav-link" onClick={closeMenu}>About </a></li>
          <li className="nav-item"><a href="#services" className="nav-link" onClick={closeMenu}>Services</a></li>
          <li className="nav-item"><a href="#shop" className="nav-link" onClick={closeMenu}>Shop</a></li>
          <li className="nav-item"><a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a></li>
        </ul>

        

        <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Header;
