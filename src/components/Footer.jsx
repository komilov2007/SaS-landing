import React from 'react';
import All from '../assets/img/all.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">pence</div>
        <div className="footer-links">
          <div>
            <h5>Menu</h5>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Features</a>
            <a href="#">Pricing</a>
          </div>
          <div>
            <h5>Help</h5>
            <a href="#">Support</a>
            <a href="#">FAQs</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
          <div>
            <h5>Subscribe</h5>
            <p>Get the latest updates and offers.</p>
            <div className="subscribe">
              <input type="email" placeholder="Your email" />
              <button>→</button>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <small>© 2025 paci — All rights reserved.</small>
        <div className="socials">
          <i></i>
          <i></i>
          <i></i>
        </div>
      </div>
    </footer>
  );
}
