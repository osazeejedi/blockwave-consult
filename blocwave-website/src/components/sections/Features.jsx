import React from 'react';
import './Features.css';

const Features = ({ data }) => {
  const featureIcons = {
    'Custom Software Development': '💻',
    'IT Consulting & Cloud Infrastructure': '☁️',
    'DevOps & Automation': '⚙️',
    'Product Design & Strategy': '🎨',
    'AI & Data Engineering': '🤖'
  };

  return (
    <section className="features section">
      <div className="container">
        <div className="features__header">
          <h2 className="features__title">Our Core Services</h2>
          <p className="features__subtitle">
            We deliver end-to-end solutions that help businesses scale and innovate
          </p>
        </div>
        
        <div className="features__grid">
          {data.items.map((feature, index) => (
            <div key={index} className="features__item">
              <div className="features__icon">
                <span className="features__icon-emoji">
                  {featureIcons[feature] || '🚀'}
                </span>
              </div>
              <h3 className="features__item-title">{feature}</h3>
              <div className="features__item-description">
                {feature === 'Custom Software Development' && 
                  'Full-stack applications, APIs, and scalable backend systems built with modern technologies.'
                }
                {feature === 'IT Consulting & Cloud Infrastructure' && 
                  'Strategic technology guidance and cloud solutions to optimize your operations.'
                }
                {feature === 'DevOps & Automation' && 
                  'Streamlined deployment pipelines and automated workflows for faster delivery.'
                }
                {feature === 'Product Design & Strategy' && 
                  'User-centered design and strategic planning to bring your vision to life.'
                }
                {feature === 'AI & Data Engineering' && 
                  'Machine learning solutions and data pipelines to unlock business insights.'
                }
              </div>
            </div>
          ))}
        </div>
        
        <div className="features__stats">
          <div className="features__stat">
            <div className="features__stat-number">50+</div>
            <div className="features__stat-label">Projects Delivered</div>
          </div>
          <div className="features__stat">
            <div className="features__stat-number">25+</div>
            <div className="features__stat-label">Happy Clients</div>
          </div>
          <div className="features__stat">
            <div className="features__stat-number">99%</div>
            <div className="features__stat-label">Success Rate</div>
          </div>
          <div className="features__stat">
            <div className="features__stat-number">24/7</div>
            <div className="features__stat-label">Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
