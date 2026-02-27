// src/herosection/HeroSection.jsx
import React, { useState } from 'react';
import Portal from '../components/portal/Portal'; // Fixed import - using Portal, not PortalSelector
import './herosection.css';

const HeroSection = () => {
  const [showPortal, setShowPortal] = useState(false);

  const handleGetStarted = () => {
    setShowPortal(true);
  };

  const handleBackToHero = () => {
    setShowPortal(false);
  };

  // If showPortal is true, render the Portal component
  if (showPortal) {
    return (
      <>
        <Portal /> {/* Using Portal component here */}
      </>
    );
  }

  // Original Hero Section (only shown when showPortal is false)
  return (
    <section className="hero">
      <div className="hero-background"></div>

      <div className="hero-content">
        {/* Left side - text */}
        <div className="hero-text-container">
          <h1 className="hero-title">
            Applicant Tracking System <span className="highlight">(Bridge)</span>
          </h1>

          <p className="hero-subtitle">
            Find the best talent with modern tools and thoughtful design.
          </p>

          <div className="hero-cta-buttons">
            <button className="btn primary" onClick={handleGetStarted}>
              Get Started
            </button>
          </div>

          <div className="hero-trust">
             The best application for communication
          </div>
        </div>

        {/* Right side - image / visual */}
        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img
              src="/src/assets/front-img.jpg"
              alt="Modern development workspace"
              className="hero-main-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;