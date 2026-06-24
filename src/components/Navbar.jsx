import React, { useState } from 'react';
import '../style/Navbar.css';

const Navbar = () => {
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
        {/* Logo */}
        <div className="navbar-logo">
          <a href="#accueil">
            <img src="/img/logo.png" alt="Beverly Hills Construction logo" />
          </a>
        </div>

        {/* Menu Burger */}
        <div className={`menu-icon ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation Links */}
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="#accueil" className="nav-link" onClick={closeMenu}>
              Accueil
            </a>
          </li>
          <li className="nav-item">
            <a href="#a-propos" className="nav-link" onClick={closeMenu}>
              À propos
            </a>
          </li>
          <li className="nav-item">
            <a href="#services" className="nav-link" onClick={closeMenu}>
              Services
            </a>
          </li>
          <li className="nav-item">
            <a href="#engins" className="nav-link" onClick={closeMenu}>
              Nos engins
            </a>
          </li>
          <li className="nav-item">
            <a href="#contact" className="nav-link contact-btn" onClick={closeMenu}>
              Nous contacter
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;