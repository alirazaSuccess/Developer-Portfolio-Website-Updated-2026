import React, { useState, useEffect, useCallback } from 'react';
import { NAV_ITEMS } from '../data';

export default function Navbar({ dark, toggleDark, active }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scroll = useCallback((id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${dark ? 'dark' : 'light'}`}>
        <div className="nav-logo">
          <span>AA</span>
          <span>ALIRAZA AHMED</span>
        </div>
        
        <div className="nav-links hide-mobile">
          {NAV_ITEMS.map(i => (
            <button key={i} onClick={() => scroll(i)} className={`nav-link ${active === i.toLowerCase() ? 'active' : ''}`}>
              {i}
            </button>
          ))}
          <button onClick={toggleDark} className={`theme-toggle ${dark ? 'dark' : 'light'}`}>
            <span className="theme-toggle-knob" />
          </button>
        </div>
        
        <button onClick={() => setMobileOpen(v => !v)} className={`mobile-toggle show-mobile ${mobileOpen ? 'open' : ''}`}>
          <div className="mobile-toggle-line line1" />
          <div className="mobile-toggle-line line2" />
          <div className="mobile-toggle-line line3" />
        </button>
      </nav>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''} ${dark ? 'dark' : 'light'}`}>
        {NAV_ITEMS.map(i => (
          <button key={i} onClick={() => scroll(i)} className={`mobile-menu-btn ${dark ? 'dark' : 'light'}`}>
            {i}
          </button>
        ))}
      </div>
    </>
  );
}