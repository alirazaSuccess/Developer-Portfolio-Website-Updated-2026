import React from 'react';
import { useInView } from '../hooks/useInView';
import { STATS } from '../data';
import SectionLabel from './SectionLabel';
import StatCounter from './StatCounter';

export default function AboutSection() {
  const [ref, inView] = useInView();
  return (
    <section id="about" ref={ref} className="section">
      <div className="section-container">
        <SectionLabel label="About Me" index="01" inView={inView} />
        <div className="about-flex">
          <div className={`about-card-wrap ${inView ? 'visible' : 'hidden'}`}>
            <div className="about-card">
              <div className="about-card-emoji">👨‍💻</div>
              <h3 className="about-card-name">Aliraza Ahmed</h3>
              <p className="about-card-role">MERN STACK DEVELOPER</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { label: "Location", val: "Karachi, Pakistan" },
                  { label: "Email", val: "alirazamahar304@gmail.com", small: true },
                  { label: "Phone", val: "+92 323 320 9357" },
                  { label: "Age", val: "21 Years" },
                  { label: "Availability", val: "Open to work", green: true },
                ].map(d => (
                  <div key={d.label} className="about-detail">
                    <span className="about-detail-label">{d.label}</span>
                    <span className={`about-detail-val ${d.green ? 'green' : ''} ${d.small ? 'small' : ''}`}>{d.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className={`about-content ${inView ? 'visible' : 'hidden'}`}>
            <h2 className="about-heading">
              Crafting Digital<br />
              <span className="about-heading-gradient">Experiences</span> That Matter
            </h2>
            <p className="about-desc">
              I'm a results-driven MERN Stack Developer with a passion for building production-grade web and mobile applications. My journey spans the full JavaScript ecosystem — from responsive React.js interfaces to scalable Node.js back-ends and MongoDB databases.
            </p>
            <p className="about-desc">
              Currently, I'm contributing to the official e-commerce platform for <strong>TRUE TRIBE</strong>, an international fashion brand based in Paris — demonstrating real business value delivery in a fast-paced global environment. I thrive in collaborative teams and take pride in writing clean, maintainable, and future-proof code.
            </p>
            <h3 className="timeline-title">Experience & Education</h3>
            <div className="timeline">
              <div className="timeline-line" />
              {[
                { year: "2024–Present", title: "Web Developer — TRUE TRIBE", sub: "Paris, France · Full-time", desc: "Maintaining and enhancing the brand's official e-commerce site. Performance optimization, Shopify workflows, Core Web Vitals.", color: "#6366f1" },
                { year: "2025–Present", title: "BS Software Engineering", sub: "Virtual University of Pakistan", desc: "In progress — building a strong theoretical foundation alongside practical experience.", color: "#a78bfa" },
                { year: "2021–2023", title: "MERN Stack Certification", sub: "Professional Certification", desc: "Comprehensive project-based training covering MongoDB, Express, React, React Native, and Node.js.", color: "#8b5cf6" },
                { year: "2023–2025", title: "Intermediate in Computer Science", sub: "Govt. Degree College, Karachi", desc: "ICS — strong foundations in programming and computer science fundamentals.", color: "#c4b5fd" },
              ].map((t, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot" style={{ background: t.color, boxShadow: `0 0 12px ${t.color}80` }} />
                  <div className="timeline-year" style={{ color: t.color }}>{t.year}</div>
                  <div className="timeline-item-title">{t.title}</div>
                  <div className="timeline-item-sub">{t.sub}</div>
                  <div className="timeline-item-desc">{t.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="stats-grid">
          {STATS.map(s => <StatCounter key={s.label} {...s} inView={inView} />)}
        </div>
      </div>
    </section>
  );
}