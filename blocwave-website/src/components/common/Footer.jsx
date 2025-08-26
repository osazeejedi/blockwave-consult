import React from 'react';
import { Link } from 'react-router-dom';
import { siteContent } from '../../data/content';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Services', path: '/services' },
      { name: 'Projects', path: '/projects' },
      { name: 'Careers', path: '/careers' }
    ],
    services: [
      { name: 'Software Engineering', path: '/services#software' },
      { name: 'IT Consulting', path: '/services#consulting' },
      { name: 'Cloud Infrastructure', path: '/services#cloud' },
      { name: 'AI & Data Engineering', path: '/services#ai' }
    ],
    resources: [
      { name: 'Blog', path: '/blog' },
      { name: 'Case Studies', path: '/projects' },
      { name: 'Documentation', path: '/docs' },
      { name: 'Support', path: '/support' }
    ]
  };

  const socialLinks = [
    { name: 'LinkedIn', url: 'https://linkedin.com/company/blocwave-consult', icon: 'linkedin' },
    { name: 'Twitter', url: 'https://twitter.com/blocwave', icon: 'twitter' },
    { name: 'GitHub', url: 'https://github.com/blocwave', icon: 'github' },
    { name: 'Email', url: 'mailto:hello@blocwave.com', icon: 'email' }
  ];

  return (
    <footer className="footer">
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer__main">
          {/* Company Info */}
          <div className="footer__section footer__section--brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-text">{siteContent.company.name}</span>
            </Link>
            <p className="footer__tagline">{siteContent.company.tagline}</p>
            <p className="footer__description">
              Building scalable digital solutions for startups and enterprises across Africa and beyond.
            </p>
            
            {/* Social Links */}
            <div className="footer__social">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="footer__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <span className={`footer__social-icon footer__social-icon--${social.icon}`}>
                    {social.icon === 'linkedin' && '💼'}
                    {social.icon === 'twitter' && '🐦'}
                    {social.icon === 'github' && '💻'}
                    {social.icon === 'email' && '✉️'}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="footer__section">
            <h4 className="footer__section-title">Company</h4>
            <ul className="footer__links">
              {footerLinks.company.map((link) => (
                <li key={link.name} className="footer__link-item">
                  <Link to={link.path} className="footer__link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="footer__section">
            <h4 className="footer__section-title">Services</h4>
            <ul className="footer__links">
              {footerLinks.services.map((link) => (
                <li key={link.name} className="footer__link-item">
                  <Link to={link.path} className="footer__link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div className="footer__section">
            <h4 className="footer__section-title">Resources</h4>
            <ul className="footer__links">
              {footerLinks.resources.map((link) => (
                <li key={link.name} className="footer__link-item">
                  <Link to={link.path} className="footer__link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer__section">
            <h4 className="footer__section-title">Get in Touch</h4>
            <div className="footer__contact">
              <p className="footer__contact-item">
                <span className="footer__contact-icon">📍</span>
                Abuja, Nigeria
              </p>
              <p className="footer__contact-item">
                <span className="footer__contact-icon">✉️</span>
                <a href="mailto:hello@blocwave.com" className="footer__contact-link">
                  helloosaze@gmail.com
                </a>
              </p>
              <p className="footer__contact-item">
                <span className="footer__contact-icon">📞</span>
                <a href="tel:+234-xxx-xxx-xxxx" className="footer__contact-link">
                  +234 8165645293
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="footer__newsletter">
          <div className="footer__newsletter-content">
            <h3 className="footer__newsletter-title">Stay Updated</h3>
            <p className="footer__newsletter-text">
              Get the latest insights on technology trends and digital transformation.
            </p>
          </div>
          <form className="footer__newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              className="footer__newsletter-input"
              required
            />
            <button type="submit" className="btn btn-primary footer__newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>

        {/* Footer Bottom */}
        <div className="footer__bottom">
          <div className="footer__bottom-content">
            <p className="footer__copyright">
              © {currentYear} {siteContent.company.name}. All rights reserved.
            </p>
            <div className="footer__legal">
              <Link to="/privacy" className="footer__legal-link">Privacy Policy</Link>
              <Link to="/terms" className="footer__legal-link">Terms of Service</Link>
              <Link to="/cookies" className="footer__legal-link">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
