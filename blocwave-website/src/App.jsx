import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import PlaceholderPage from './pages/PlaceholderPage';
import './styles/globals.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route 
            path="/projects" 
            element={
              <PlaceholderPage 
                title="Projects" 
                description="Explore our portfolio of successful projects and case studies from startups to enterprise clients."
              />
            } 
          />
          <Route 
            path="/careers" 
            element={
              <PlaceholderPage 
                title="Careers" 
                description="Join our team of talented engineers, designers, and consultants building the future of technology."
              />
            } 
          />
          <Route 
            path="/contact" 
            element={
              <PlaceholderPage 
                title="Contact" 
                description="Get in touch with us to discuss your project, partnership opportunities, or any questions you may have."
              />
            } 
          />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
