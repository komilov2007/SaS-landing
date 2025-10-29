import React from 'react';
import All from '../assets/img/all.png';

export default function Testimonials() {
  return (
    <section className="testimonials">
      <h2>We have millions of best wishers</h2>
      <div className="cards">
        <div className="card">
          <p>
            “This app completely changed how I manage my expenses. Super easy to
            use!”
          </p>
          <h4>— Sarah Lee</h4>
        </div>
        <div className="card">
          <p>“Finally an app that helps me save money with real insights!”</p>
          <h4>— David Smith</h4>
        </div>
        <div className="card">
          <p>“Love the interface and cloud sync, it just works everywhere.”</p>
          <h4>— Aisha Rahman</h4>
        </div>
      </div>
    </section>
  );
}
