import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = ({ data }) => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__content">
          <div className="hero__text">
            <h1 className="hero__headline">
              {data.headline}
            </h1>
            <p className="hero__subheadline">
              {data.subheadline}
            </p>
            <div className="hero__actions">
              <Link to="/services" className="btn btn-primary btn-lg hero__cta">
                {data.cta}
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg hero__secondary">
                Get in Touch
              </Link>
            </div>
          </div>
          
          <div className="hero__visual">
            <div className="hero__graphic">
              <div className="hero__graphic-element hero__graphic-element--1"></div>
              <div className="hero__graphic-element hero__graphic-element--2"></div>
              <div className="hero__graphic-element hero__graphic-element--3"></div>
              <div className="hero__graphic-element hero__graphic-element--4"></div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="hero__scroll">
          <span className="hero__scroll-text">Scroll to explore</span>
          <div className="hero__scroll-indicator">
            <div className="hero__scroll-dot"></div>
          </div>
        </div>
      </div>
      
      {/* Background elements */}
      <div className="hero__bg">
        <div className="hero__bg-element hero__bg-element--1"></div>
        <div className="hero__bg-element hero__bg-element--2"></div>
        <div className="hero__bg-element hero__bg-element--3"></div>
      </div>
    </section>
  );
};

export default Hero;
