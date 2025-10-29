import React from 'react';
import All from '../assets/img/all.png';

export default function Cta() {
  return (
    <section className="cta">
      <div className="cta-content">
        <h3>20M+ downloaded from 32 different countries</h3>
        <p>Try demo for 7 days with full features.</p>
        <button className="cta-btn">Try Demo</button>
      </div>
      <div className="cta-illustrations">
        <img src={All} alt="illustration left" />
        <img src={All} alt="illustration right" />
      </div>
    </section>
  );
}
