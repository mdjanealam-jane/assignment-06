import React from 'react';

function Footer() {
  return (
    <footer className="footer p-10 bg-neutral text-neutral-content">
      <aside>
        <p className="text-2xl font-bold text-white mb-2">DigiTools</p>
        <p>Premium digital tools for creators,<br/>professionals, and businesses.</p>
      </aside> 
      <nav>
        <h6 className="footer-title">Product</h6> 
        <a className="link link-hover">Features</a>
        <a className="link link-hover">Pricing</a>
        <a className="link link-hover">Templates</a>
      </nav> 
      <nav>
        <h6 className="footer-title">Company</h6> 
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Contact</a>
        <a className="link link-hover">Jobs</a>
      </nav> 
    </footer>
  );
}

export default Footer;