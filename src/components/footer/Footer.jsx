import React from 'react';
import './Footer.css';  // we'll create this next

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand / Logo section */}
        <div className="footer-brand">
          <div className="logo">BRIDGE</div>
          <p className="tagline">
            Connecting talent with opportunities — recruiters, job seekers, and interns.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#recruiter">Recruiter</a></li>
            <li><a href="#job-seeker">Job Seeker</a></li>
            <li><a href="#intern">Intern</a></li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p>Email: hello@bridge.com</p>
          <p>Phone: +237 670 670 731</p>
          <div className="social-icons">
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Tiktok">Tiktok</a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
    </footer>
  );
};

export default Footer;