import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';

import Features from './components/Features.jsx';
import Product from './components/Product.jsx';
import Testimonials from './components/Testimonials.jsx';
import Cta from './components/Cta.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="device">
      <Header />
      <Hero />

      <Features />
      <Product />
      <Testimonials />
      <Cta />
      <Footer />
    </div>
  );
}
