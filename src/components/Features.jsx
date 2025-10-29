import React from 'react';
import All from '../assets/img/all.png';

export default function Features() {
  return (
    <section className="features">
      <div className="feature">
        <h3>Real-time support with cloud</h3>
        <img src={All} alt="" />
      </div>
      <div className="feature alt">
        <h3>Save cost for you and family</h3>
        <img src={All} alt="" />
      </div>
      <div className="feature">
        <img src={All} alt="" />
        <h3>Use anytime when you need</h3>
      </div>
    </section>
  );
}
