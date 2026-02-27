import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
// import logo from '../../assets/logo.jpg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  // Removed unused/wrongly used "isclick" state

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
    // console.log('Menu toggled:', !isOpen);   // optional
  };

  return (
    <div>
      <nav className="navbar">
      <div className="logo">
        BRIDGE
        {/* {logo && <img src={logo} alt="Bridge Logo" className="nav-img" />} */}
      </div>

      {/* Hamburger / Close button - visible on mobile */}
      <button
        type="button"
        className={`nav-toggler ${isOpen ? 'open' : ''}`}
        onClick={handleToggle}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {/* Navigation links - hidden/shown via CSS + isOpen */}
      <div className={`nav-menu ${isOpen ? 'nav-open' : ''}`}>
        <ul className="nav-links">
          <li><Link to={'/'}>Home</Link></li>
          <li><Link to={'/portal'}>Recruiter</Link></li>
          <li><Link to={'/portal'}>Job Seeker</Link></li>
          <li><Link to={'/portal'}>Intern</Link></li>
        </ul>
      </div>
    </nav>
    </div>
  );
};

export default Navbar;