import React from 'react';
import './Testimonial.css';

const Testimonial = ({ data }) => {
  return (
    <section className="testimonial section bg-dark">
      <div className="container">
        <div className="testimonial__content">
          <div className="testimonial__quote-icon">
            <span>"</span>
          </div>
          
          <blockquote className="testimonial__quote">
            {data.quote}
          </blockquote>
          
          <div className="testimonial__author">
            <div className="testimonial__author-info">
              <cite className="testimonial__author-name">
                {data.author}
              </cite>
              <div className="testimonial__author-company">
                Lagos-based Fintech Startup
              </div>
            </div>
            
            <div className="testimonial__rating">
              <div className="testimonial__stars">
                {[...Array(5)].map((_, index) => (
                  <span key={index} className="testimonial__star">★</span>
                ))}
              </div>
              <span className="testimonial__rating-text">5.0 out of 5</span>
            </div>
          </div>
          
          <div className="testimonial__metrics">
            <div className="testimonial__metric">
              <div className="testimonial__metric-number">90</div>
              <div className="testimonial__metric-label">Days to Market</div>
            </div>
            <div className="testimonial__metric">
              <div className="testimonial__metric-number">3x</div>
              <div className="testimonial__metric-label">Performance Boost</div>
            </div>
            <div className="testimonial__metric">
              <div className="testimonial__metric-number">100%</div>
              <div className="testimonial__metric-label">Uptime</div>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="testimonial__decoration">
          <div className="testimonial__decoration-element testimonial__decoration-element--1"></div>
          <div className="testimonial__decoration-element testimonial__decoration-element--2"></div>
          <div className="testimonial__decoration-element testimonial__decoration-element--3"></div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
