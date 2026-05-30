import React, { useState, useEffect } from 'react';
import { useInView } from '../hooks/useInView';
import {
  FaGithub,
  FaLinkedin,
  FaFacebook
} from "react-icons/fa";

export default function HeroSection() {
  const [typed, setTyped] = useState("");
  const [tIdx, setTIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const titles = ["MERN Stack Developer", "React.js Engineer", "Shopify Developer", "Mobile App Builder", "Frontend Specialist"];

  useEffect(() => {
    const curr = titles[tIdx];
    const speed = deleting ? 40 : 80;
    const timeout = setTimeout(() => {
      if (!deleting && charIdx < curr.length) {
        setTyped(curr.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === curr.length) {
        setTimeout(() => setDeleting(true), 2000);
      } else if (deleting && charIdx > 0) {
        setTyped(curr.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else {
        setDeleting(false);
        setTIdx(t => (t + 1) % titles.length);
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, tIdx]);

  const [ref, inView] = useInView(0.1);

  return (
    <section id="home" ref={ref} className="hero">
      <div className="hero-bg">
        <div className="hero-blob1" />
        <div className="hero-blob2" />
        <div className="hero-grid" />
      </div>

      <div className="hero-content">
        <div className="hero-flex">
          <div className={`hero-text ${inView ? 'visible' : 'hidden'}`}>
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              AVAILABLE FOR WORK
            </div>
            <div className="hero-greeting">Hello, I'm</div>
            <h1 className="hero-title">
              <span className="hero-title-main">ALIRAZA</span><br />
              <span className="hero-title-sub">AHMED</span>
            </h1>
            <div className="hero-typed">
              <span className="hero-typed-prefix">&gt;</span>&nbsp;
              {typed}
              <span className="hero-typed-cursor">|</span>
            </div>
            <p className="hero-desc">
              Results-driven full-stack developer crafting production-grade web & mobile applications for international clients. Currently maintaining the official <strong>TRUE TRIBE</strong> e-commerce platform in Paris.
            </p>
            <div className="hero-buttons">
              <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="btn-primary">
                Hire Me
              </button>
              <a href="https://aliraza-ahmed.netlify.app/" target="_blank" rel="noreferrer" className="btn-outline">
                View Resume
              </a>
            </div>
            <div className="hero-socials">
              {[
                { icons: <FaGithub />, href: "https://github.com/alirazaSuccess" },
                { icons: <FaLinkedin />, href: "https://www.linkedin.com/in/aliraza-ahmed-677396323/" },
                { icons: <FaFacebook />, href: "https://web.facebook.com/profile.php?id=100079454942001" },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social-link">
                  {s.icons}
                </a>
              ))}
            </div>
          </div>

          <div className={`hero-avatar-wrap ${inView ? 'visible' : 'hidden'}`}>
            <div className="hero-avatar-container">
              <div className="hero-avatar">
                <div className="hero-avatar-bg">
                  {/* <div className="hero-avatar-emoji">🧑‍💻</div> */}
                  <img src='../assets/MYIMAGE1.png' alt='portfolio-image' />
                </div>
              </div>
              <div className="hero-floating-badge top">🟣 MERN Stack</div>
              <div className="hero-floating-badge bottom">🌍 Paris Office</div>
            </div>
          </div>
        </div>

        <div className="hero-scroll-indicator">
          <div className="hero-scroll-line" />
          <span className="hero-scroll-text">Scroll to explore</span>
          <div className="hero-scroll-pulse" />
        </div>
      </div>
    </section>
  );
}