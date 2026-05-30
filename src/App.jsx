import React, { useState, useEffect } from 'react';
import './global.css';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("home");
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const h = () => {
      const doc = document.documentElement;
      const pct = (window.scrollY / (doc.scrollHeight - doc.clientHeight)) * 100;
      setScrollPct(pct);
      const secs = ["home", "about", "skills", "services", "projects", "contact"];
      for (let i = secs.length - 1; i >= 0; i--) {
        const el = document.getElementById(secs[i]);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(secs[i]); break; }
      }
    };
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div className={`portfolio-root ${dark ? '' : 'light'}`}>
      {/* Scroll progress */}
      <div style={{ position: "fixed", top: 0, left: 0, height: 3, width: scrollPct + "%", background: "linear-gradient(90deg,#6366f1,#a78bfa,#c4b5fd)", zIndex: 9999, transition: "width .1s" }} />
      <Navbar dark={dark} toggleDark={() => setDark(d => !d)} active={active} />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}