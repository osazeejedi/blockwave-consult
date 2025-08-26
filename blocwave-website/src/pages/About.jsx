import React from 'react';
import { siteContent } from '../data/content';
import './About.css';

const About = () => {
  const aboutPageData = siteContent.pages.find(page => page.title === 'About Us');
  const textSection = aboutPageData.sections.find(section => section.type === 'text');
  const missionValuesSection = aboutPageData.sections.find(section => section.type === 'mission-values');

  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="about-hero section">
        <div className="container">
          <div className="about-hero__content">
            <h1 className="about-hero__title">{textSection.headline}</h1>
            <p className="about-hero__description">{textSection.content}</p>
          </div>
          <div className="about-hero__visual">
            <div className="about-hero__graphic">
              <div className="about-hero__graphic-element about-hero__graphic-element--1"></div>
              <div className="about-hero__graphic-element about-hero__graphic-element--2"></div>
              <div className="about-hero__graphic-element about-hero__graphic-element--3"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="mission-values section bg-dark">
        <div className="container">
          <div className="mission-values__content">
            <div className="mission-values__mission">
              <h2>Our Mission</h2>
              <p>{missionValuesSection.mission}</p>
            </div>
            
            <div className="mission-values__values">
              <h2>Our Values</h2>
              <div className="values-grid">
                {missionValuesSection.values.map((value, index) => (
                  <div key={index} className="value-card">
                    <div className="value-card__icon">
                      {index === 0 && '🎯'}
                      {index === 1 && '🤝'}
                      {index === 2 && '🔍'}
                      {index === 3 && '⚡'}
                    </div>
                    <h3 className="value-card__title">{value}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Info Section */}
      <section className="company-info section">
        <div className="container">
          <div className="company-info__content">
            <div className="company-info__text">
              <h2>About {siteContent.company.name}</h2>
              <p className="company-info__tagline">{siteContent.company.tagline}</p>
              <p className="company-info__description">{siteContent.company.description}</p>
            </div>
            
            <div className="company-info__stats">
              <div className="stat-card">
                <div className="stat-card__number">50+</div>
                <div className="stat-card__label">Projects Delivered</div>
              </div>
              <div className="stat-card">
                <div className="stat-card__number">25+</div>
                <div className="stat-card__label">Happy Clients</div>
              </div>
              <div className="stat-card">
                <div className="stat-card__number">99%</div>
                <div className="stat-card__label">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta section bg-primary">
        <div className="container">
          <div className="about-cta__content text-center">
            <h2 className="text-light">Ready to Work With Us?</h2>
            <p className="text-light mb-xl">
              Let's discuss how we can help transform your ideas into scalable digital solutions.
            </p>
            <div className="about-cta__actions">
              <a href="/contact" className="btn btn-secondary btn-lg">
                Start a Conversation
              </a>
              <a href="/services" className="btn btn-outline btn-lg">
                View Our Services
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
