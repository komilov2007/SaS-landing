import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">pence</div>
      <nav className="nav">
        <a>Features</a>
        <a>Pricing</a>
        <a>Docs</a>
        <button className="try">Try for free</button>
      </nav>
    </header>
  );
};

export default Header;
