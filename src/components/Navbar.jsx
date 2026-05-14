import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      <nav className={`navbar glass-panel ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-container">
          <NavLink to="/" className="nav-logo">
            <img src="/images/vyper-logo.png" alt="Vyper" />
          </NavLink>
          
          <div className="nav-links desktop-only">
            <NavLink to="/" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>HOME</NavLink>
            <NavLink to="/team" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>E-SPORT</NavLink>
          </div>

          <button className="mobile-toggle desktop-hidden interactive" onClick={toggleMenu}>
            {menuOpen ? <X size={28} color="var(--text-primary)" /> : <Menu size={28} color="var(--text-primary)" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-links">
          <NavLink to="/" onClick={toggleMenu} className="mobile-link">HOME</NavLink>
          <NavLink to="/team" onClick={toggleMenu} className="mobile-link">E-SPORT</NavLink>
        </div>
      </div>
    </>
  );
};

export default Navbar;
