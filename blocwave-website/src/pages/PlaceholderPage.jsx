import React from 'react';
import { Link } from 'react-router-dom';
import './PlaceholderPage.css';

const PlaceholderPage = ({ title, description }) => {
  return (
    <main className="placeholder-page">
      <div className="container">
        <div className="placeholder-page__content">
          <h1 className="placeholder-page__title">{title}</h1>
          <p className="placeholder-page__description">
            {description || `The ${title} page is coming soon. We're working hard to bring you amazing content.`}
          </p>
          <div className="placeholder-page__actions">
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Get in Touch
            </Link>
          </div>
        </div>
        
        <div className="placeholder-page__visual">
          <div className="placeholder-page__icon">
            {title === 'About Us' && '👥'}
            {title === 'Services' && '⚙️'}
            {title === 'Projects' && '🚀'}
            {title === 'Careers' && '💼'}
            {title === 'Contact' && '📧'}
            {!['About Us', 'Services', 'Projects', 'Careers', 'Contact'].includes(title) && '🔧'}
          </div>
          <p className="placeholder-page__status">Under Construction</p>
        </div>
      </div>
    </main>
  );
};

export default PlaceholderPage;
