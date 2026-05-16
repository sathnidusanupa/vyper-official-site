import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-logo">
          <img src="/images/vyper-logo.png" alt="Vyper" />
        </div>
        <div className="footer-links">
          <a href="https://www.youtube.com/channel/UC2Il_Lx2mGNCI7qxGO-KfwQ" target="_blank" rel="noopener noreferrer" className="interactive">YOUTUBE</a>
          <a href="https://www.tiktok.com/@vyper.0fficial" target="_blank" rel="noopener noreferrer" className="interactive">TIKTOK</a>
          <a href="mailto:contact@vyperofficial.com" className="interactive">CONTACT</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} VYPER OFFICIAL. All rights reserved.</p>
        <p className="footer-credit">Developed for Domination</p>
      </div>
    </footer>
  );
};

export default Footer;
