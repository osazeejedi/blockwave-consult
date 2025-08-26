import React from 'react';
import { Link } from 'react-router-dom';
import { siteContent } from '../data/content';
import './Services.css';

const Services = () => {
  const servicesPageData = siteContent.pages.find(page => page.title === 'Services');
  const servicesGrid = servicesPageData.sections.find(section => section.type === 'services-grid');

  return (
    <main className="services-page">
      {/* Hero Section */}
      <section className="services-hero section">
        <div className="container">
          <div className="services-hero__content text-center">
            <h1 className="services-hero__title">Our Services</h1>
            <p className="services-hero__description">
              We deliver end-to-end solutions that help businesses scale and innovate with cutting-edge technology and strategic expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="services-grid section">
        <div className="container">
          <div className="services-grid__content">
            {servicesGrid.items.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-card__icon">
                  {index === 0 && '💻'}
                  {index === 1 && '🔧'}
                  {index === 2 && '☁️'}
                  {index === 3 && '🤖'}
                  {index === 4 && '🎨'}
                  {index === 5 && '📊'}
                </div>
                <h3 className="service-card__title">{service.name}</h3>
                <p className="service-card__description">{service.description}</p>
                <div className="service-card__features">
                  {index === 0 && (
                    <ul>
                      <li>Full-stack web applications</li>
                      <li>Mobile app development</li>
                      <li>API design & integration</li>
                      <li>Database architecture</li>
                    </ul>
                  )}
                  {index === 1 && (
                    <ul>
                      <li>System architecture review</li>
                      <li>Performance optimization</li>
                      <li>Security audits</li>
                      <li>Technology roadmapping</li>
                    </ul>
                  )}
                  {index === 2 && (
                    <ul>
                      <li>AWS/GCP/Azure deployment</li>
                      <li>CI/CD pipeline setup</li>
                      <li>Container orchestration</li>
                      <li>Cost optimization</li>
                    </ul>
                  )}
                  {index === 3 && (
                    <ul>
                      <li>Machine learning models</li>
                      <li>Data pipeline automation</li>
                      <li>Chatbot development</li>
                      <li>Analytics dashboards</li>
                    </ul>
                  )}
                  {index === 4 && (
                    <ul>
                      <li>User experience research</li>
                      <li>Interface design</li>
                      <li>Prototyping & testing</li>
                      <li>Design systems</li>
                    </ul>
                  )}
                  {index === 5 && (
                    <ul>
                      <li>MVP planning</li>
                      <li>Market analysis</li>
                      <li>Technical feasibility</li>
                      <li>Growth strategy</li>
                    </ul>
                  )}
                </div>
                <Link to="/contact" className="service-card__cta">
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="services-process section bg-dark">
        <div className="container">
          <div className="services-process__content">
            <div className="services-process__header text-center">
              <h2>Our Process</h2>
              <p>We follow a proven methodology to deliver exceptional results</p>
            </div>
            
            <div className="process-steps">
              <div className="process-step">
                <div className="process-step__number">01</div>
                <h3 className="process-step__title">Discovery</h3>
                <p className="process-step__description">
                  We start by understanding your business goals, technical requirements, and constraints to create a tailored solution.
                </p>
              </div>
              
              <div className="process-step">
                <div className="process-step__number">02</div>
                <h3 className="process-step__title">Planning</h3>
                <p className="process-step__description">
                  Our team designs the architecture, creates detailed specifications, and establishes project timelines and milestones.
                </p>
              </div>
              
              <div className="process-step">
                <div className="process-step__number">03</div>
                <h3 className="process-step__title">Development</h3>
                <p className="process-step__description">
                  We build your solution using agile methodologies, with regular check-ins and iterative improvements.
                </p>
              </div>
              
              <div className="process-step">
                <div className="process-step__number">04</div>
                <h3 className="process-step__title">Deployment</h3>
                <p className="process-step__description">
                  We deploy your solution with comprehensive testing, monitoring, and ongoing support to ensure success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="services-tech section">
        <div className="container">
          <div className="services-tech__content text-center">
            <h2>Technologies We Use</h2>
            <p className="services-tech__description">
              We work with modern, proven technologies to build scalable and maintainable solutions
            </p>
            
            <div className="tech-categories">
              <div className="tech-category">
                <h3>Frontend</h3>
                <div className="tech-tags">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Vue.js</span>
                  <span className="tech-tag">Angular</span>
                  <span className="tech-tag">TypeScript</span>
                  <span className="tech-tag">Next.js</span>
                </div>
              </div>
              
              <div className="tech-category">
                <h3>Backend</h3>
                <div className="tech-tags">
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">Java</span>
                  <span className="tech-tag">Go</span>
                  <span className="tech-tag">PHP</span>
                </div>
              </div>
              
              <div className="tech-category">
                <h3>Cloud & DevOps</h3>
                <div className="tech-tags">
                  <span className="tech-tag">AWS</span>
                  <span className="tech-tag">Google Cloud</span>
                  <span className="tech-tag">Azure</span>
                  <span className="tech-tag">Docker</span>
                  <span className="tech-tag">Kubernetes</span>
                </div>
              </div>
              
              <div className="tech-category">
                <h3>Databases</h3>
                <div className="tech-tags">
                  <span className="tech-tag">PostgreSQL</span>
                  <span className="tech-tag">MongoDB</span>
                  <span className="tech-tag">Redis</span>
                  <span className="tech-tag">MySQL</span>
                  <span className="tech-tag">Elasticsearch</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta section bg-primary">
        <div className="container">
          <div className="services-cta__content text-center">
            <h2 className="text-light">Ready to Start Your Project?</h2>
            <p className="text-light mb-xl">
              Let's discuss how our services can help you achieve your business goals and accelerate your growth.
            </p>
            <div className="services-cta__actions">
              <Link to="/contact" className="btn btn-secondary btn-lg">
                Get a Quote
              </Link>
              <Link to="/projects" className="btn btn-outline btn-lg">
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
