import React from 'react';
import { siteContent } from '../data/content';
import Hero from '../components/sections/Hero';
import Features from '../components/sections/Features';
import Testimonial from '../components/sections/Testimonial';

const Home = () => {
  const homePageData = siteContent.pages.find(page => page.title === 'Home');
  
  const heroData = homePageData.sections.find(section => section.type === 'hero');
  const featuresData = homePageData.sections.find(section => section.type === 'features');
  const testimonialData = homePageData.sections.find(section => section.type === 'testimonial');

  return (
    <main className="home">
      {heroData && <Hero data={heroData} />}
      {featuresData && <Features data={featuresData} />}
      {testimonialData && <Testimonial data={testimonialData} />}
    </main>
  );
};

export default Home;
