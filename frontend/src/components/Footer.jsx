import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Github, Heart } from 'lucide-react';
import { teamMembers, specialThanks } from '../mockData';

const Footer = () => {
  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/donate', label: 'Donate Food' },
    { path: '/request', label: 'Request Food' },
    { path: '/how-it-works', label: 'How It Works' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <footer className="footer-custom">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-brand">
              <Heart className="footer-brand-icon" />
              <h3>Feed The Hunger</h3>
            </div>
            <p className="footer-tagline">
              Don't Waste, Donate. Together we can fight hunger and reduce food waste.
            </p>
            <div className="footer-address">
              <MapPin size={16} />
              <span>Narasaraopet Engineering College</span>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Contact Information</h4>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <Mail size={14} />
                <a href={`mailto:${teamMembers[0].email}`}>{teamMembers[0].email}</a>
              </div>
              <div className="footer-contact-item">
                <Phone size={14} />
                <span>{teamMembers[0].phone}</span>
              </div>
              <div className="footer-social">
                <a href={teamMembers[0].linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
                <a href={teamMembers[0].github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-links">
            <Link to="/privacy" className="footer-bottom-link">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms" className="footer-bottom-link">Terms of Service</Link>
            <span>•</span>
            <Link to="/accessibility" className="footer-bottom-link">Accessibility</Link>
            <span>•</span>
            <Link to="/report" className="footer-bottom-link">Report Issue</Link>
          </div>
          <p className="footer-copyright">
            © 2025 All rights reserved by Narasaraopet Engineering College
          </p>
          <p className="footer-developed">
            Developed by Team Feed The Hunger
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;