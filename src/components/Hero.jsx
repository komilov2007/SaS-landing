import React from 'react';
import HeroFoto from '../assets/img/hero.png';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          Track your Expenses &<br />
          Save Money
        </h1>
        <p>Manage and analyse your income and expenses in one place.</p>
        <div className="hero-actions">
          <button className="primary">Try for free</button>
          <span className="meta">— Web, iOS and Android</span>
        </div>
      </div>
      <div className="hero-ill">
        <img src={HeroFoto} alt="hero" />
      </div>
    </section>
  );
}
